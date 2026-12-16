from app.database import Base
from sqlalchemy import Column, String, Integer, Text, Numeric, Boolean

class Product(Base):
    __tablename__ = "products"

    id=Column(Integer, primary_key=True, autoincrement=True)
    name=Column(String(100), nullable=False)
    description=Column(Text, nullable=True)
    price=Column(Numeric(10,2), nullable=False)
    quantity=Column(Integer, nullable=False, default=0)
    category=Column(String(50), nullable=False)
    is_available=Column(Boolean, nullable=False, default=True)



