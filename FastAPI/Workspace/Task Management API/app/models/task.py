from sqlalchemy import Column, Integer, String, DateTime, func, Enum, Text, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base
from app.enums import TaskStatus, TaskPriority

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=True)
    due_date = Column(Date, nullable=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    # Task status: restricts values to pending, in_progress, completed
    status = Column(
        Enum(
            TaskStatus,             # Allowed Python enum members
            name="task_status",     # PostgreSQL enum type name

            # Store enum values ("pending") instead of names ("PENDING")
            values_callable=lambda enum_cls: [member.value for member in enum_cls]
        ),
        server_default=TaskStatus.PENDING.value,  # Default when omitted
        nullable=False                          # Prevents SQL NULL
    )
    # Task priority: restricts values to low, medium, high
    priority = Column(
        Enum(
            TaskPriority,
            name="task_priority",
            values_callable=lambda enum_cls: [member.value for member in enum_cls]
        ),
        server_default=TaskPriority.MEDIUM.value,  # Default when omitted
        nullable=False
    )
    # Access the user who owns this particular task
    owner = relationship("User", back_populates="tasks")
    completed_at = Column(DateTime(timezone=True), nullable=True)