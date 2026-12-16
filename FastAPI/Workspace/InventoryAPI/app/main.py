from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from app.database import Base, engine, get_db
from app.models.product import Product
from app.routers import product as product_router

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(product_router.router)

# @app.get("/")
# def home():
#     return "Home Page"

# # testing endpoint
# @app.get("/test-session")
# def test_session(db:Session=Depends(get_db)):
#     result = isinstance(db, Session)

#     return {"session created": result}