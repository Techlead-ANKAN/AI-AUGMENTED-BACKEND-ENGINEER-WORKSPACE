from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer

from app.models.user import User
from app.security.tokens import decode_access_token, InvalidAccessTokenError
from app.services.user import get_user_by_id
from app.database import SessionLocal

# Configure token endpoint and Bearer token extraction
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="auth/login"
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:

    try:
        # Validate JWT and extract the user ID
        user_id = decode_access_token(token)

    except InvalidAccessTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"}
        ) from None

    # Retrieve the user from the database
    user = get_user_by_id(db, user_id)

    # Reject authentication if the user does not exist
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Return the authenticated User ORM object
    return user
    