from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class VaultItem(Base):
    __tablename__ = "vault_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    category = Column(String, nullable=False)
    description = Column(String, nullable=True)
    secret_value = Column(String, nullable=False)
    owner_email = Column(String, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    owner_email = Column(String, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Beneficiary(Base):
    __tablename__ = "beneficiaries"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    relationship = Column(String, nullable=False)
    owner_email = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class BeneficiaryAccess(Base):
    __tablename__ = "beneficiary_access"

    id = Column(Integer, primary_key=True, index=True)

    beneficiary_id = Column(Integer, nullable=False)
    vault_item_id = Column(Integer, nullable=True)
    document_id = Column(Integer, nullable=True)

    owner_email = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
