from sqlalchemy.orm import Session
from typing import Optional
from decimal import Decimal
from sqlalchemy.exc import SQLAlchemyError, IntegrityError

from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate

def create_product(db: Session, product: ProductCreate):

    try:
        # Convert pydantic object into a python dictionary
        product_data = product.model_dump()

        # Convert dictionary data into a SQLAlchemy ORM object
        db_product = Product(**product_data)

        # Register the product for insertion in to the database
        db.add(db_product)

        # Commit the transaction to save the product   
        db.commit()

        # Reload the saved product, including the database-generated ID
        db.refresh(db_product)

        return db_product

    except SQLAlchemyError:
        db.rollback()
        raise


def get_all_products(
    db: Session,

    # Search parameters
    search: Optional[str] = None,
    category: Optional[str] = None,
    min_price: Optional[Decimal] = None,
    max_price: Optional[Decimal] = None,
    is_available: Optional[bool] = None,

    # Sort parameters
    sort_by: str = "id",
    sort_order: str = "asc",
    page: int = 1,
    limit: int = 10
):

    try:
        # Initialize the query without executing it
        query = db.query(Product)
    
        # Search by product name
        if search is not None:
            query = query.filter(
                Product.name.ilike(f"%{search}%")
            )
    
        # Filter by category
        if category is not None:
            query = query.filter(Product.category == category)
    
        # Filter by minimum price
        if min_price is not None:
            query = query.filter(Product.price >= min_price)
    
        # Filter by maximum price
        if max_price is not None:
            query = query.filter(Product.price <= max_price)
    
        # Filter by availability
        if is_available is not None:
            query = query.filter(Product.is_available == is_available)
    
    
    
        # ------------------Sorting------------------ 
        sort_columns = {
            "id": Product.id,
            "name": Product.name,
            "price": Product.price,
            "quantity": Product.quantity
        }
    
        # select the request column for sorting and use ID as fallback
        sel_sort_column = sort_columns.get(sort_by, Product.id)
    
        # applying order of sorting
        if sort_order == "desc":
            query = query.order_by(sel_sort_column.desc(), Product.id.desc())
        else:
            query = query.order_by(sel_sort_column.asc(), Product.id.asc())
    
    
        # ----------------Pagination----------------------
        offset = (page - 1) * limit
    
        # Executing the final query and returning the requested page
        return query.offset(offset).limit(limit).all()
    
    except SQLAlchemyError:

        db.rollback()
        raise


def get_product_byID(db:Session, product_id: int):
    
    db_result = db.query(Product).filter(Product.id == product_id).first()

    return db_result

def update_product(db:Session, product_id: int, product: ProductUpdate):
    
    result = get_product_byID(db, product_id)

    if result == None:
        return None
    else:
        
        # Return pydantic data into a dictionary
        product_data = product.model_dump()

        # Update each attribute of the searched product
        for key, value in product_data.items():
            setattr(result, key, value)

        # Save the updated product to PostgreSQL Database
        db.commit()

        # Reload the updated values from the database
        db.refresh(result)

        # return the updated ORM object to the router
        return result
    

def delete_product(db:Session, product_id: int):

    try:
        result = get_product_byID(db, product_id)

        if result == None:
            return False
        else:
            db.delete(result)

            db.commit()

            return True
    
    except SQLAlchemyError:
        db.rollback()
        raise

