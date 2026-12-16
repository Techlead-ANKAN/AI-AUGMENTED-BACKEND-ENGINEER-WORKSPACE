from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

db_url = "postgresql://postgres:admin@localhost:5432/fastapi_db_1"

engine = create_engine(db_url)

session = sessionmaker(autocommit=False, autoflush=False, bind=engine)