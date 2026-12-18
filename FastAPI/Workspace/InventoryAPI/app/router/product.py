from fastapi import APIRouter, Depends, status, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, Literal
from decimal import Decimal

from app.database import get_db
from app.schemas.product import ProductCreate, ProductResponse, ProductUpdate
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
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    return product_service.create_product(db, product)


# GET endpoint to get products (sorted and filtered with pagination)
@router.get(
    "/",
    response_model=list[ProductResponse],
    status_code=status.HTTP_200_OK
)
def get_all_products(
    db:Session=Depends(get_db),
    search: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    min_price: Optional[Decimal] = Query(default=None, ge=0),
    max_price: Optional[Decimal] = Query(default=None, ge=0),
    is_available: Optional[bool] = Query(default=None),
    sort_by: Literal["id", "name", "price", "quantity"] = Query(default="id"),
    sort_order: Literal["asc", "desc"] = Query(default="asc"),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=10, ge=1, le=100)
    ):

    if min_price is not None and max_price is not None and (min_price > max_price):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Minimum price cannot be greater than maximum price"
        )


    return product_service.get_all_products(    
    db=db,
    search=search,
    category=category,
    min_price=min_price,
    max_price=max_price,
    is_available=is_available,
    sort_by=sort_by,
    sort_order=sort_order,
    page=page,
    limit=limit
)


# GET endpoint to get product by it's ID
@router.get(
    "/{product_id}",
    response_model=ProductResponse,
    status_code=status.HTTP_200_OK
)
def get_product_by_ID(product_id: int, db:Session=Depends(get_db)):
    result = product_service.get_product_byID(db, product_id)

    if result is None:
        raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found"
        )

    return result


# PUT endpoint to update an existing product
@router.put(
    "/{product_id}",
    response_model=ProductResponse,
    status_code=status.HTTP_200_OK
)
def update_product(product_id: int, product: ProductUpdate, db: Session = Depends(get_db)):

    result = product_service.update_product(db, product_id, product)

    if result is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )

    return result


# DELETE endpoint to delete an existing product
@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_product(product_id: int, db: Session=Depends(get_db)):

    result = product_service.delete_product(db, product_id)

    if result == False:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return
    