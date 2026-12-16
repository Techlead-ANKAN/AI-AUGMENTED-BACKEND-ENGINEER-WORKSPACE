# ============================================================
# DATABASE CONFIGURATION
# File: app/database.py
# Purpose: Configure SQLAlchemy, establish database connectivity,
#          and prepare the session factory for database operations.
# ============================================================


# -------------------- IMPORTS --------------------

# Import the database connection URL loaded from the .env file
from app.config import DATABASE_URL

# sessionmaker: Creates a factory for generating database sessions.
# declarative_base: Creates a base class for SQLAlchemy ORM models.
from sqlalchemy.orm import sessionmaker, declarative_base

# Used to create the SQLAlchemy database engine.
from sqlalchemy import create_engine


# -------------------- DATABASE URL --------------------

# Contains the database dialect, driver, username, password,
# hostname, port and database name.
db_url = DATABASE_URL


# -------------------- DECLARATIVE BASE --------------------

# Creates a common parent class for all SQLAlchemy ORM models.
# Every database model (Product, User, Order, etc.) inherits
# from this Base class.
#
# It also maintains metadata about registered tables,
# columns, data types and constraints.
Base = declarative_base()


# -------------------- DATABASE ENGINE --------------------

# Creates the SQLAlchemy engine, which acts as a bridge
# between the Python application and the PostgreSQL database.
#
# Responsibilities:
# - Manage database connections.
# - Manage connection pooling.
# - Communicate with the database driver.
# - Facilitate SQL statement execution.
#
# Creating the engine does not immediately open a connection.
engine = create_engine(db_url)


# -------------------- SESSION FACTORY --------------------

# Creates a factory that generates individual database sessions.
#
# These sessions will be used to perform database operations
# such as Create, Read, Update and Delete (CRUD).
#
# bind=engine:
# Associates the session factory with our database engine.
#
# autocommit=False:
# Database changes are not automatically committed.
# We explicitly use db.commit() to commit transactions.
#
# autoflush=False:
# Prevents automatic flushing of pending changes before queries.
# Changes can be flushed manually using db.flush().
# Calling db.commit() still performs a flush.

SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()