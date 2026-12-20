import os
from dotenv import load_dotenv

load_dotenv()

try:
    DATABASE_URL=os.getenv("DATABASE_URL")
except:
    raise ValueError("DATABASE_URL not found")