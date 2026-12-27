from sqlalchemy.orm import Session
from sqlalchemy import or_
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from psycopg.errors import UniqueViolation
import secrets, logging

from app.models.user import User
from app.schemas.user import UserCreate
from app.security.passwords import hash_password, verify_password


logger = logging.getLogger(__name__)

class UserAlreadyExistsError(Exception):
    pass


class InvalidCredentialsError(Exception):
    pass


def get_existing_user(db: Session, username:str, email:str):
    result = db.query(User).filter(
        or_(
            User.username == username,
            User.email == email
        )
    ).first()

    return result


def register_user(db:Session, user:UserCreate):

    existing_user = get_existing_user(db, user.username, user.email)

    if existing_user is not None:
        raise UserAlreadyExistsError("User is already registered")
    else:
        new_user = User(
            username = user.username,
            email = user.email,
            hashed_password = hash_password(user.password)
        )


    try:
        db.add(new_user)
        db.commit()

    except IntegrityError as error:
        db.rollback()

        if isinstance(error.orig, UniqueViolation):
            raise UserAlreadyExistsError() from None

        raise

    except SQLAlchemyError:
        db.rollback()
        raise

    db.refresh(new_user)

    logger.info(
        "User registered successfully | owner_id=%s",
        new_user.id
    )

    return new_user


def get_user_by_username(db:Session, username: str) -> User | None:
    
    user = db.query(User).filter(User.username == username).first()

    if user is None:
        return None

    return user

# Reduces login timing differences for nonexistent users
DUMMY_PASSWORD_HASH = hash_password(secrets.token_urlsafe(32))

def authenticate_user(
    db: Session,
    username: str,
    password: str
) -> User:

    # Retrieve user from the database
    user = get_user_by_username(db, username)

    # Perform dummy verification if the user does not exist
    if user is None:
        verify_password(password, DUMMY_PASSWORD_HASH)

        logger.warning("Invalid login attempt")

        raise InvalidCredentialsError("Invalid Credentials")

    # Compare submitted password with the stored hash
    if not verify_password(password, user.hashed_password):

        logger.warning("Invalid login attempt")

        raise InvalidCredentialsError("invalid Credentials")

    # Return authenticated user
    return user


def get_user_by_id(db: Session, user_id: int) -> User | None:


    user = db.query(User).filter(User.id == user_id).first()

    return user