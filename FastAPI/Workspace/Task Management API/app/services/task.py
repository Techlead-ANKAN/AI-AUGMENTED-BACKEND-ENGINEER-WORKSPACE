from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.task import Task
from app.schemas.task import TaskCreate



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

