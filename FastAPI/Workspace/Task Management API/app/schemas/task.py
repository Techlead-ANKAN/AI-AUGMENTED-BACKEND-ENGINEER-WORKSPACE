from datetime import date, datetime
from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Optional
from app.enums import TaskStatus, TaskPriority



class TaskBase(BaseModel):

    title: str = Field(min_length=1, max_length=150)
    description: Optional[str] = Field(default=None)
    status: TaskStatus = Field(default=TaskStatus.PENDING)
    priority: TaskPriority = Field(default=TaskPriority.MEDIUM)
    due_date: Optional[date] = Field(None)

    @field_validator("title", mode="before")
    @classmethod
    def validate_title(cls, value):
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Title cannot be empty")
        return value



class TaskCreate(TaskBase):
    pass


class TaskResponse(TaskBase):

    id: int
    owner_id: int
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime]

    model_config = ConfigDict(from_attributes=True)


class TaskUpdate(BaseModel):

    title: Optional[str] = Field(min_length=1, max_length=150, default=None)
    description: Optional[str] = None
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    due_date: Optional[date] = None


    # Reject explicit null values for non-nullable database fields
    @field_validator("title", "status", "priority", mode="before")
    @classmethod
    def validate_non_nullable_fields(cls, value):
        if value is None:
            raise ValueError("This field cannot be null")
        return value

    @field_validator("title", mode="before")
    @classmethod
    def validate_title(cls, value):
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Title cannot be empty")      
        return value