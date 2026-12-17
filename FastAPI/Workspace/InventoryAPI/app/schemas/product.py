# Pydantic imports for schema creation, validation and configuration
from pydantic import BaseModel, Field, ConfigDict
from decimal import Decimal  # Maintains exact precision for prices
from typing import Optional  # Allows a field to contain None


# BASE SCHEMA: Common fields and validation rules shared by other schemas.
# Avoids writing the same fields multiple times through inheritance.
class ProductBase(BaseModel):

    name: str = Field(min_length=1, max_length=100)  # Required, 1-100 characters
    description: Optional[str] = Field(default=None)  # Optional description
    price: Decimal = Field(gt=0, max_digits=10, decimal_places=2)  # Positive price
    quantity: int = Field(ge=0, default=0)  # Cannot be negative
    category: str = Field(min_length=1, max_length=50)  # Required, 1-50 characters
    is_available: bool = Field(default=True)  # Available by default


# REQUEST SCHEMA: Validates incoming product data from the client.
# Inherits all fields from ProductBase. No ID is required from the client.
class ProductCreate(ProductBase):
    pass


# RESPONSE SCHEMA: Defines the product data returned to the client.
# Inherits all common fields and includes the database-generated ID.
class ProductResponse(ProductBase):
    id: int

    # Allows Pydantic to read attributes directly from SQLAlchemy ORM objects
    # and convert them into API response data.
    model_config = ConfigDict(from_attributes=True)



class ProductUpdate(ProductBase):
    pass