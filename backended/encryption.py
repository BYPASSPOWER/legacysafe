from cryptography.fernet import Fernet
from dotenv import load_dotenv
import os

load_dotenv()

KEY = os.getenv("ENCRYPTION_KEY")

if not KEY:
    raise ValueError("ENCRYPTION_KEY is missing. Add it to your .env file.")

cipher = Fernet(KEY.encode())

def encrypt_data(data: str):
    return cipher.encrypt(data.encode()).decode()

def decrypt_data(data: str):
    return cipher.decrypt(data.encode()).decode()
