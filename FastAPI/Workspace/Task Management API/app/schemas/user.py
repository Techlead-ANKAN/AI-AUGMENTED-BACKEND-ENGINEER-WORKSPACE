from pydantic import BaseModel, Field, EmailStr, ConfigDict, field_validator
from datetime import datetime

class UserBase(BaseModel):

    username: str = Field(min_length=3, max_length=50)
    email: EmailStr = Field(max_length=255)

    @field_validator("username", mode="before")
    @classmethod
    def validate_username(cls, value):
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Username cannot be empty")

        return value


class UserCreate(UserBase):

    password: str = Field(min_length=15, max_length=128)


class UserResponse(UserBase):

    id: int
    created_at : datetime

    model_config = ConfigDict(from_attributes=True)