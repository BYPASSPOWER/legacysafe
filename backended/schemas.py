from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr

    class Config:
        from_attributes = True


class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

class VaultItemCreate(BaseModel):
    title: str
    category: str
    description: str | None = None
    secret_value: str

class VaultItemResponse(BaseModel):
    id: int
    title: str
    category: str
    description: str | None = None
    secret_value: str
    owner_email: EmailStr

    class Config:
        from_attributes = True

class BeneficiaryCreate(BaseModel):
    full_name: str
    email: EmailStr
    relationship: str


class BeneficiaryResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    relationship: str
    owner_email: EmailStr

    class Config:
        from_attributes = True

class BeneficiaryAccessCreate(BaseModel):
    beneficiary_id: int
    vault_item_id: int | None = None
    document_id: int | None = None


class BeneficiaryAccessResponse(BaseModel):
    id: int
    beneficiary_id: int
    vault_item_id: int | None = None
    document_id: int | None = None
    owner_email: EmailStr

    class Config:
        from_attributes = True
