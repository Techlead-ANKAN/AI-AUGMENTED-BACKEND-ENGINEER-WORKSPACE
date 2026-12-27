from typing import Optional
from datetime import datetime, timezone, date
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
import logging

from app.models.task import Task, TaskStatus
from app.schemas.task import TaskCreate, TaskUpdate
from app.enums import TaskStatus, TaskPriority


logger = logging.getLogger(__name__)


def create_task(db:Session, task:TaskCreate, owner_id: int) -> Task:

    completed_at = None

    if task.status == TaskStatus.COMPLETED:
        completed_at = datetime.now(timezone.utc)

    new_task = Task(
        title=task.title,
        description=task.description,
        status=task.status,
        priority=task.priority,
        due_date=task.due_date,
        owner_id=owner_id,
        completed_at=completed_at
    )

    try:
        db.add(new_task)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise

    db.refresh(new_task)


    logger.info(
        "Task created successfully | task_id=%s | owner_id=%s",
        new_task.id,
        owner_id
    )
    return new_task


def get_tasks_by_owner(
    db:Session, 
    owner_id: int,
    search: Optional[str] = None,
    status: Optional[TaskStatus] = None,
    priority: Optional[TaskPriority] = None,
    due_date_from: Optional[date] = None,
    due_date_to: Optional[date] = None,
    sort_by: str="id",
    sort_order: str="asc",
    page: int=1,
    limit: int=10
) -> list[Task]:

    tasks = db.query(Task).filter(Task.owner_id == owner_id)

    if search is not None:
        tasks = tasks.filter(Task.title.ilike(f"%{search}%"))

    if status is not None:
        tasks = tasks.filter(Task.status == status)

    if priority is not None:
        tasks = tasks.filter(Task.priority == priority)

    if due_date_from is not None:
        tasks = tasks.filter(Task.due_date >= due_date_from)

    if due_date_to is not None:
        tasks = tasks.filter(Task.due_date <= due_date_to)


    # ================ SORTING ================
    sort_columns = {
        "id": Task.id,
        "title": Task.title,
        "priority": Task.priority,
        "status": Task.status,
        "due_date": Task.due_date,
        "created_at": Task.created_at,
        "updated_at": Task.updated_at,
        "completed_at": Task.completed_at
    }


    selected_sort_col = sort_columns.get(sort_by, Task.id)

    if sort_order == "desc":
        tasks = tasks.order_by(
        selected_sort_col.desc().nulls_last(),
        Task.id.desc()
        )
    else:
        tasks = tasks.order_by(
        selected_sort_col.asc().nulls_last(),
        Task.id.asc()
        )
    # ================ PAGINATION ================
    offset = (page - 1) * limit
    
    # Executing the final query and returning the requested page
    return tasks.offset(offset).limit(limit).all()

 
def get_task_by_id(db:Session, task_id: int, owner_id: int) -> Task | None:
    return db.query(Task).filter(Task.id == task_id, Task.owner_id == owner_id).first()


def update_task(
    db: Session,
    task_id: int,
    task: TaskUpdate,
    owner_id: int
) -> Task | None:

    # Retrieve the existing task with ownership verification
    existing_task = get_task_by_id(db, task_id, owner_id)

    if existing_task is None:
        return None

    # Extract only explicitly submitted fields
    update_data = task.model_dump(exclude_unset=True)

    if "status" in update_data:
        existing_status = existing_task.status
        new_status = update_data["status"]


        # Set completion timestamp when the task becomes completed
        if existing_status != TaskStatus.COMPLETED and new_status == TaskStatus.COMPLETED:
            update_data["completed_at"] = datetime.now(timezone.utc)

        # Clear completion timestamp if a task is again re-opened
        elif existing_status == TaskStatus.COMPLETED and new_status != TaskStatus.COMPLETED:
            update_data["completed_at"] = None

    try:
        # Update the submitted task attributes
        for field_name, field_value in update_data.items():
            setattr(existing_task, field_name, field_value)

        # Persist changes to the database
        db.commit()

    except SQLAlchemyError:
        db.rollback()
        raise

    # Reload the updated task from the database
    db.refresh(existing_task)

    logger.info(
        "Task updated successfully | task_id=%s | owner_id=%s",
        existing_task.id,
        owner_id
    )

    return existing_task


def delete_task(db:Session, task_id: int, owner_id: int) -> bool:

    existing_task = get_task_by_id(db, task_id, owner_id)

    if existing_task is None:
        return False

    try:
        db.delete(existing_task)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise

    logger.info(
        "Task deleted successfully | task_id=%s | owner_id=%s",
        existing_task.id,
        owner_id
    )
    return True 