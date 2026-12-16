# Import FastAPI to create our backend application
from fastapi import Depends, FastAPI

# Import the Products Pydantic model from models.py
# This model defines the structure, fields and data types of a product
from models import Products

from database import session, engine

import database_models

from sqlalchemy.orm import Session 

# Create an instance of the FastAPI application
# All our API endpoints will be registered using this app object
app = FastAPI()

database_models.Base.metadata.create_all(bind=engine)


# ============================================================
# 1. ROOT ENDPOINT
# ============================================================

# HTTP Method: GET
# URL: http://127.0.0.1:8000/
# Purpose: Display a welcome message when accessing the root URL

@app.get("/")
def greet():
    return ("Welcome User...")


# ============================================================
# 2. TEMPORARY DATABASE
# ============================================================

# A Python list containing multiple Products objects
# Each object represents an individual product
#
# We are using this list instead of an actual database for learning.
# Since it is stored in memory, all modifications will be lost
# when the application restarts.

products = [
    Products(id=1011, name="Phone", description="A smartphone", price=699.99, qty=50),
    Products(id=2022, name="Laptop", description="A powerful laptop", price=999.99, qty=30),
    Products(id=3022, name="Pen", description="A blue ink pen", price=1.99, qty=100),
    Products(id=4011, name="Table", description="A wooden table", price=199.99, qty=20)
]

def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()

def init_db():
    db = session()

    count = db.query(database_models.Product).count

    if count == 0:
        for product in products:
            db.add(database_models.Product(**product.model_dump()))

            db.commit()

init_db()


# ============================================================
# 3. GET ALL PRODUCTS — READ OPERATION
# ============================================================

# HTTP Method: GET
# URL: http://127.0.0.1:8000/products
# Purpose: Retrieve all products from our temporary database

@app.get("/products")
def get_all_products(db: Session = Depends(get_db)):

    # Return the entire products list
    # FastAPI automatically converts the Python objects into JSON
    
    db_products = db.query(database_models.Product).all()
    
    return (db_products)


# ============================================================
# 4. GET PRODUCT BY ID — READ OPERATION
# ============================================================

# HTTP Method: GET
# URL: http://127.0.0.1:8000/product/1011
# Purpose: Retrieve a specific product using its unique ID
#
# {id} is called a Path Parameter because its value
# is received directly from the URL path.

@app.get("/product/{id}")
def get_product_byID(id: int):

    # id: int tells FastAPI that the received ID must be an integer.
    # FastAPI automatically performs type conversion and validation.

    # Traverse through every product object in the products list
    for product in products:

        # Compare the current product's ID with the requested ID
        if product.id == id:

            # If both IDs match, return the corresponding product
            # The return statement also terminates the function
            return product

    # Python's for-else block:
    # If the loop completes without finding and returning
    # a matching product, this else block executes.
    else:
        return "Product not found"


# ============================================================
# 5. ADD A NEW PRODUCT — CREATE OPERATION
# ============================================================

# HTTP Method: POST
# URL: http://127.0.0.1:8000/product
# Purpose: Receive a new product from the client and store it

@app.post("/product")
def add_product(p: Products):

    # p: Products tells FastAPI to expect a JSON request body
    # that follows the Products Pydantic model.
    #
    # FastAPI automatically:
    # 1. Receives the JSON data from the client
    # 2. Validates the data using the Products model
    # 3. Converts the JSON data into a Products object
    # 4. Stores that object in the parameter 'p'

    # append() adds the new product object at the end of the list
    products.append(p)

    # Return the newly added product as a JSON response
    return p


# ============================================================
# 6. UPDATE AN EXISTING PRODUCT — UPDATE OPERATION
# ============================================================

# HTTP Method: PUT
# URL: http://127.0.0.1:8000/product?id=1011
# Purpose: Replace an existing product with updated product data
#
# Here, we receive two things from the client:
# 1. id             -> Query Parameter
# 2. updated_product -> JSON Request Body

@app.put("/product")
def update_product(id: int, updated_product: Products):

    # id: int is treated as a Query Parameter because
    # it is not mentioned inside the endpoint's URL path.
    #
    # updated_product: Products is treated as a Request Body
    # because Products is a Pydantic model.

    # len(products) returns the total number of products
    # range(len(products)) generates their list indexes.
    #
    # For example, if there are 4 products:
    # range(4) generates indexes: 0, 1, 2, 3
    #
    # We are using indexes instead of directly iterating over
    # objects because we want to replace an element in the list.

    for i in range(len(products)):

        # products[i] accesses the product at the current index
        # products[i].id accesses the ID of that product

        # Check whether the current product's ID
        # matches the ID provided by the client
        if products[i].id == id:

            # Replace the entire existing product object
            # with the newly received product object.
            #
            # PUT is generally used for complete replacement
            # of an existing resource.

            products[i] = updated_product

            # Return a success message and terminate the function
            return "Product updated successfully"

    # If the entire list has been searched and no matching
    # product has been found, return this message.
    return "No such product found"


# ============================================================
# 7. DELETE AN EXISTING PRODUCT — DELETE OPERATION
# ============================================================

# HTTP Method: DELETE
# URL: http://127.0.0.1:8000/product?id=1011
# Purpose: Remove a specific product using its ID

@app.delete("/product")
def delete_product(id: int):

    # id: int is received as a Query Parameter
    # Example: /product?id=1011

    # Iterate through the indexes of the products list
    # We need the index to identify which element to delete.
    for i in range(len(products)):

        # Compare the ID of the current product
        # with the ID provided by the client.
        if products[i].id == id:

            # The del keyword removes the product
            # located at the current index from the list.
            #
            # After deletion, the size of the list decreases
            # and subsequent elements shift their positions.

            del products[i]

            # Return a success message immediately.
            # This also prevents further iteration after deletion.
            return "Deleted successfully"

    # If no matching product ID is found after searching
    # the entire list, return this message.
    return "No such product found"