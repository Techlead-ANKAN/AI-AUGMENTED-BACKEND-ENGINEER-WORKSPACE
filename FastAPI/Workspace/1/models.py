# Import BaseModel from the Pydantic library
# BaseModel provides automatic data validation, type conversion,
# object initialization and data serialization.
from pydantic import BaseModel


# ============================================================
# PRODUCT MODEL / PYDANTIC SCHEMA
# ============================================================

# Create a class named Products that inherits from BaseModel.
#
# This class defines the structure of a product and specifies
# what fields and data types a product must contain.
#
# FastAPI uses this model to validate incoming request bodies.

class Products(BaseModel):

    # Unique identification number of the product
    id: int

    # Name of the product
    name: str

    # Description of the product
    description: str

    # Price of the product (supports decimal values)
    price: float

    # Available quantity of the product
    qty: int


# ============================================================
# WHY WE DO NOT NEED A CONSTRUCTOR (__init__)
# ============================================================

# In normal Python OOP, we manually define a constructor
# to initialize the instance variables of an object.

# However, since our Products class inherits from BaseModel,
# Pydantic automatically handles object initialization.

# Therefore, we do not need to write the following constructor:

# def __init__(self, id, name, description, price, qty):
#     self.id = id
#     self.name = name
#     self.description = description
#     self.price = price
#     self.qty = qty


# ============================================================
# BENEFITS OF USING PYDANTIC BASEMODEL
# ============================================================

# 1. Automatically initializes objects without writing __init__.
#
# 2. Validates incoming data against the declared field types.
#
# 3. Automatically converts compatible data types.
#    Example: "1011" (string) into 1011 (integer).
#
# 4. Ensures all required fields are provided.
#
# 5. Raises validation errors when invalid data is provided.
#
# 6. Supports conversion of Python objects into dictionaries
#    and JSON data.
#
# 7. Helps FastAPI automatically generate API documentation
#    in Swagger UI (/docs).