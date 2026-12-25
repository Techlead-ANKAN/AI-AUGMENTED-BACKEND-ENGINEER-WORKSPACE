from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.schemas.task import TaskCreate, TaskResponse
from app.services.task import create_task, get_tasks_by_owner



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