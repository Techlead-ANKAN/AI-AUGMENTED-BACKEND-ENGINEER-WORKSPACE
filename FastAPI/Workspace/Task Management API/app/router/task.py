from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.schemas.task import TaskCreate, TaskResponse, TaskUpdate
from app.services.task import create_task, get_tasks_by_owner, update_task



router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)



@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED
)
def create_task_endpoint(task:TaskCreate, db:Session=Depends(get_db), current_user:User=Depends(get_current_user)):

    return create_task(db, task, current_user.id)


@router.get(
    "",
    response_model=list[TaskResponse],
    status_code=status.HTTP_200_OK
)
def get_tasks_endpoint(db:Session=Depends(get_db), current_user:User=Depends(get_current_user)):
    return get_tasks_by_owner(db, current_user.id)


@router.patch(
    "/{task_id}",
    response_model=TaskResponse,
    status_code=status.HTTP_200_OK
)
def update_task_endpoint(
    task_id: int,
    task: TaskUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    updated_task = update_task(
        db, task_id, task, current_user.id
    )

    if updated_task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return updated_task