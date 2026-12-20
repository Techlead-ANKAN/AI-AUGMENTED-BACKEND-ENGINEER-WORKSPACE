from app.config import DATABASE_URL
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Database Connectivity
engine = create_engine(DATABASE_URL)

# Parent for ORM Models
Base = declarative_base()

# Session Factory
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)