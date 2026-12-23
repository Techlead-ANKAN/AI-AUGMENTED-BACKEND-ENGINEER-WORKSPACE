from sqlalchemy.orm import Session
from sqlalchemy import or_
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from psycopg.errors import UniqueViolation

from app.models.user import User
from app.schemas.user import UserCreate
from app.security.passwords import hash_password


class UserAlreadyExistsError(Exception):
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

    return new_user
