from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate



def create_task(db:Session, task:TaskCreate, owner_id: int) -> Task:

    new_task = Task(
        title=task.title,
        description=task.description,
        status=task.status,
        priority=task.priority,
        due_date=task.due_date,
        owner_id=owner_id
    )

    try:
        db.add(new_task)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise

    db.refresh(new_task)
    return new_task


def get_tasks_by_owner(db:Session, owner_id: int) -> list[Task]:

    return db.query(Task).filter(Task.owner_id == owner_id).all()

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

    return True 