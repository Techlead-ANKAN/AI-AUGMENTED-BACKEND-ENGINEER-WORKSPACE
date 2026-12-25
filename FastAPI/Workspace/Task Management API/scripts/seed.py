"""Development-only seed data. Run from project root: python -m scripts.seed"""
from datetime import date, timedelta
from sqlalchemy import or_
from sqlalchemy.exc import SQLAlchemyError
from app.database import SessionLocal
from app.models.user import User
from app.models.task import Task
from app.enums import TaskStatus, TaskPriority
from app.security.passwords import hash_password, verify_password

PASSWORD = '123456789123456'
USERS = {
    'alex': ['Learn FastAPI routing', 'Design REST endpoints', 'Review JWT authentication', 'Write API documentation', 'Practice SQL joins', 'Configure Docker', 'Review database indexes', 'Implement pagination', 'Fix validation errors', 'Write unit tests'],
    'contani': ['Design login screen', 'Review accessibility', 'Build dashboard layout', 'Optimize images', 'Fix navigation bugs', 'Create reusable components', 'Review pull requests', 'Update project README'],
    'david': ['Configure CI pipeline', 'Monitor API latency', 'Review application logs', 'Create database backup', 'Practice Git branching', 'Configure environment variables', 'Review security headers'],
    'emma': ['Prepare sprint plan', 'Review project requirements', 'Write integration tests', 'Organize project backlog', 'Prepare release notes'],
    'james': [],
}
STATUSES = [TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.COMPLETED] * 8 + [TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.PENDING, TaskStatus.PENDING]
PRIORITIES = [TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH]

def seed():
    created_users = created_tasks = skipped_users = skipped_tasks = 0
    index = 0
    today = date.today()
    with SessionLocal() as db:
        try:
            for username, titles in USERS.items():
                email = f'{username}@example.com'
                matches = db.query(User).filter(or_(User.username == username, User.email == email)).all()
                if matches:
                    if len(matches) != 1 or matches[0].username != username or matches[0].email != email or not verify_password(PASSWORD, matches[0].hashed_password):
                        raise ValueError(f'Existing account conflicts with seed user {username}; no changes committed.')
                    user = matches[0]
                    skipped_users += 1
                else:
                    user = User(username=username, email=email, hashed_password=hash_password(PASSWORD))
                    db.add(user)
                    db.flush()
                    created_users += 1
                for title in titles:
                    status = STATUSES[index]
                    priority = PRIORITIES[index % 3]
                    due_date = None if index % 5 == 0 else today + timedelta(days=(index % 15) - 5)
                    index += 1
                    existing = db.query(Task).filter(Task.owner_id == user.id, Task.title == title).first()
                    if existing is not None:
                        skipped_tasks += 1
                        continue
                    db.add(Task(title=title, description=f'Complete and review: {title}.', status=status, priority=priority, due_date=due_date, owner_id=user.id))
                    created_tasks += 1
            db.commit()
        except (SQLAlchemyError, ValueError):
            db.rollback()
            raise
    print('Seed completed successfully.')
    print(f'Users inserted: {created_users}; skipped: {skipped_users}')
    print(f'Tasks inserted: {created_tasks}; skipped: {skipped_tasks}')

if __name__ == '__main__':
    seed()
