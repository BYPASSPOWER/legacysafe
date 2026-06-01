from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import engine, Base, SessionLocal
import models
import schemas
from auth import hash_password
from auth import hash_password, verify_password, create_access_token
from fastapi.security import OAuth2PasswordBearer
from auth import verify_token
from encryption import encrypt_data, decrypt_data
from dotenv import load_dotenv
from fastapi import UploadFile, File
import shutil
import os
from fastapi.responses import FileResponse
from azure_storage import upload_to_azure
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

Base.metadata.create_all(bind=engine)


app = FastAPI(title="LegacySafe API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

def get_current_user(
    token: str = Depends(oauth2_scheme)
):
    email = verify_token(token)

    if not email:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    return email

@app.get("/")
def home():
    return {"message": "LegacySafe backend is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/register", response_model=schemas.UserResponse)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.User(
        full_name=user.full_name,
        email=user.email,
        hashed_password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

from fastapi.security import OAuth2PasswordRequestForm

@app.post("/login", response_model=schemas.TokenResponse)
def login_user(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    db_user = db.query(models.User).filter(
        models.User.email == form_data.username
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        form_data.password,
        db_user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        data={"sub": db_user.email}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }

@app.get("/vault")
def get_vault_items(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    items = db.query(models.VaultItem).filter(
        models.VaultItem.owner_email == current_user
    ).all()

    result = []

    for item in items:
        result.append({
            "id": item.id,
            "title": item.title,
            "category": item.category,
            "description": item.description,
            "secret_value": decrypt_data(item.secret_value),
            "owner_email": item.owner_email
        })

    return result

@app.post("/vault", response_model=schemas.VaultItemResponse)
def create_vault_item(
    item: schemas.VaultItemCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    new_item = models.VaultItem(
    title=item.title,
    category=item.category,
    description=item.description,
    secret_value=encrypt_data(
        item.secret_value
    ),
    owner_email=current_user
)

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item

@app.post("/upload-document")
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    file_url = upload_to_azure(
        file.file,
        f"{current_user}_{file.filename}"
    )

    document = models.Document(
        filename=file.filename,
        file_path=file_url,
        owner_email=current_user
    )

    db.add(document)
    db.commit()
    db.refresh(document)

    return {
        "message": "Document uploaded successfully",
        "document_url": file_url
    }

@app.get("/documents")
def get_documents(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    documents = db.query(models.Document).filter(
        models.Document.owner_email == current_user
    ).all()

    return documents

@app.delete("/vault/{item_id}")
def delete_vault_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    item = db.query(models.VaultItem).filter(
        models.VaultItem.id == item_id,
        models.VaultItem.owner_email == current_user
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Vault item not found"
        )

    db.delete(item)
    db.commit()

    return {
        "message": "Vault item deleted successfully"
    }

@app.put("/vault/{item_id}")
def update_vault_item(
    item_id: int,
    updated_item: schemas.VaultItemCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    item = db.query(models.VaultItem).filter(
        models.VaultItem.id == item_id,
        models.VaultItem.owner_email == current_user
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Vault item not found"
        )

    item.title = updated_item.title
    item.category = updated_item.category
    item.description = updated_item.description
    item.secret_value = encrypt_data(updated_item.secret_value)

    db.commit()
    db.refresh(item)

    return {
        "message": "Vault item updated successfully",
        "item": {
            "id": item.id,
            "title": item.title,
            "category": item.category,
            "description": item.description,
            "secret_value": decrypt_data(item.secret_value),
            "owner_email": item.owner_email
        }
    }

@app.get("/documents/{document_id}")
def get_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    document = db.query(models.Document).filter(
        models.Document.id == document_id,
        models.Document.owner_email == current_user
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    return {
        "id": document.id,
        "filename": document.filename,
        "document_url": document.file_path,
        "owner_email": document.owner_email
    }

@app.post(
    "/beneficiaries",
    response_model=schemas.BeneficiaryResponse
)
def create_beneficiary(
    beneficiary: schemas.BeneficiaryCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    new_beneficiary = models.Beneficiary(
        full_name=beneficiary.full_name,
        email=beneficiary.email,
        relationship=beneficiary.relationship,
        owner_email=current_user
    )

    db.add(new_beneficiary)
    db.commit()
    db.refresh(new_beneficiary)

    return new_beneficiary


@app.get(
    "/beneficiaries",
    response_model=list[schemas.BeneficiaryResponse]
)
def get_beneficiaries(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    beneficiaries = db.query(
        models.Beneficiary
    ).filter(
        models.Beneficiary.owner_email == current_user
    ).all()

    return beneficiaries

@app.post(
    "/beneficiary-access",
    response_model=schemas.BeneficiaryAccessResponse
)
def assign_beneficiary_access(
    access: schemas.BeneficiaryAccessCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    new_access = models.BeneficiaryAccess(
        beneficiary_id=access.beneficiary_id,
        vault_item_id=access.vault_item_id,
        document_id=access.document_id,
        owner_email=current_user
    )

    db.add(new_access)
    db.commit()
    db.refresh(new_access)

    return new_access


@app.get(
    "/beneficiary-access",
    response_model=list[schemas.BeneficiaryAccessResponse]
)
def get_beneficiary_access(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    access_items = db.query(
        models.BeneficiaryAccess
    ).filter(
        models.BeneficiaryAccess.owner_email == current_user
    ).all()

    return access_items

@app.get("/dashboard")
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    total_vault_items = db.query(models.VaultItem).filter(
        models.VaultItem.owner_email == current_user
    ).count()

    total_documents = db.query(models.Document).filter(
        models.Document.owner_email == current_user
    ).count()

    total_beneficiaries = db.query(models.Beneficiary).filter(
        models.Beneficiary.owner_email == current_user
    ).count()

    total_access_records = db.query(models.BeneficiaryAccess).filter(
        models.BeneficiaryAccess.owner_email == current_user
    ).count()

    return {
        "user": current_user,
        "total_vault_items": total_vault_items,
        "total_documents": total_documents,
        "total_beneficiaries": total_beneficiaries,
        "total_access_records": total_access_records
    }
