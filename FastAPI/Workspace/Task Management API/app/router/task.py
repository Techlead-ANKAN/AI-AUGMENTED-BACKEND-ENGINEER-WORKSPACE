from fastapi import APIRouter, Depends, status, HTTPException, Response, Query
from typing import Optional, Literal
from datetime import date
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.schemas.task import TaskCreate, TaskResponse, TaskUpdate
from app.services.task import create_task, get_tasks_by_owner, update_task, delete_task
from app.enums import TaskPriority, TaskStatus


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
def get_tasks_endpoint(
    # Dependency Injection
    db:Session=Depends(get_db), 
    current_user:User=Depends(get_current_user),

    # Searching & Filtering Parameters
    search: Optional[str] = Query(default=None),
    task_status: Optional[TaskStatus] = Query(default=None, alias="status"),
    priority: Optional[TaskPriority] = Query(default=None),
    due_date_from: Optional[date] = Query(default=None),
    due_date_to: Optional[date] = Query(default=None),

    # Sorting & Pagination Parameters
    sort_by: Literal["id", "title", "priority", "status", "due_date",  "created_at", "updated_at", "completed_at"] = Query(default="id"),
    sort_order: Literal["asc", "desc"] = Query(default="asc"),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=10, ge=1, le=100)
):

    # Validating submitted date range
    if due_date_from is not None and due_date_to is not None and due_date_from > due_date_to:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="due_date_from cannot be after due_date_to"
        )

    # return get_tasks_by_owner(db, current_user.id, search, task_status, priority, due_date_from, due_date_to)

    return get_tasks_by_owner(
        db=db,
        owner_id=current_user.id,
        search=search,
        status=task_status,
        priority=priority,
        due_date_from=due_date_from,
        due_date_to=due_date_to,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        limit=limit
    )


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


@router.delete(
    "/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_task_endpoint(task_id: int, db:Session=Depends(get_db), current_user:User=Depends(get_current_user)):
    task_deleted = delete_task(db, task_id, current_user.id)

    if task_deleted == False:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )


    return Response(
        status_code=status.HTTP_204_NO_CONTENT,
        detail="Task deleted successfully"
    )