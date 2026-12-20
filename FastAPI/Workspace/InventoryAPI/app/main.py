from fastapi import FastAPI, Depends, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from sqlalchemy.orm import Session
from app.database import Base, engine, get_db
from app.models.product import Product
from app.router import product as product_router

app = FastAPI()

# Creates missing model-defined tables in the database.
Base.metadata.create_all(bind=engine)

app.include_router(product_router.router)



# Handle unexpected database-related errors globally
@app.exception_handler(SQLAlchemyError)
def database_exception_handler(
    request: Request,
    exc: SQLAlchemyError
):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail":"An unexpected database error occured"
        }
    )


# Handle database constraint violations
@app.exception_handler(IntegrityError)
async def integrity_exception_handler(
    request: Request,
    exc: IntegrityError
):
    # Extract PostgreSQL error information
    diagnostic = getattr(exc.orig, "diag", None)

    error_code = getattr(diagnostic, "sqlstate", None)
    constraint = getattr(diagnostic, "constraint_name", None)

    # Handle a known unique constraint violation
    if error_code == "23505" and constraint == "uq_products_sku":
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "detail": "A product with this SKU already exists"
            }
        )

    # Handle unexpected integrity errors safely
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": "An unexpected database error occurred"
        }
    )
# @app.get("/")
# def home():
#     return "Home Page"

# # testing endpoint
# @app.get("/test-session")
# def test_session(db:Session=Depends(get_db)):
#     result = isinstance(db, Session)

#     return {"session created": result}