from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.dependencies import get_db
from app.router import (auth, task)
from app.logging_config import configure_logging
from app.exception_handlers import database_exception_handler

configure_logging()

app = FastAPI(
    title="Task Management API",
    version="0.1.0"
)

app.add_exception_handler(
    SQLAlchemyError,
    database_exception_handler
)

# GET /health
@app.get("/health", tags=["Health"])
def get_health():
    return {
        "status": "healthy",
        "message": "Task Management API is running"
    }


# GET/health/db
@app.get("/health/db", tags=["Health"])
def get_db_health(db: Session = Depends(get_db)):
    try:
        # Acquire database connection trough the session
        db.connection()

        return {
            "status": "healthy",
            "database": "connected"
        }
    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database unavailable"
        )


app.include_router(auth.router)


app.include_router(task.router)
