from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import session

from app.database import get_db
from app.schemas.product import ProductCreate, ProductResponse
from app.services import product as product_service

# Groups all product-related endpoints under /products
router = APIRouter(
    prefix="/products",
    tags=["Products"]
)

# POST endpoint to create a new product
@router.post(
    "",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED
)

def create_product(product: ProductCreate, db: session = Depends(get_db)):
    return product_service.create_product(db, product)