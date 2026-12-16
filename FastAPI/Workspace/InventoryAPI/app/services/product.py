from sqlalchemy.orm import session
from app.models.product import Product
from app.schemas.product import ProductCreate

def create_product(db: session, product: ProductCreate):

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