from azure.storage.blob import BlobServiceClient
from dotenv import load_dotenv
import os

load_dotenv()

connection_string = os.getenv(
    "AZURE_STORAGE_CONNECTION_STRING"
)

container_name = os.getenv(
    "AZURE_CONTAINER_NAME"
)

blob_service_client = BlobServiceClient.from_connection_string(
    connection_string
)

def upload_to_azure(file, filename):

    blob_client = blob_service_client.get_blob_client(
        container=container_name,
        blob=filename
    )

    blob_client.upload_blob(
        file,
        overwrite=True
    )

    return blob_client.url
