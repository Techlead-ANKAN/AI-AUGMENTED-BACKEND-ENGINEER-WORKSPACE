from fastapi import APIRouter, Depends, HTTPException, status, Response
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.dependencies import get_db, oauth2_scheme, get_current_user
from app.schemas.user import UserCreate, UserResponse
from app.services import user as user_service
from app.schemas.auth import TokenResponse
from app.security.tokens import create_access_token, decode_access_token, InvalidAccessTokenError
from app.services.user import (
    authenticate_user,
    InvalidCredentialsError,
    User
)




router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register(user: UserCreate, db:Session=Depends(get_db)):

    try: 
        return user_service.register_user(db, user)
    except user_service.UserAlreadyExistsError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Username or email is already registered"
        )


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    responses={
        401: {"description": "Invalid Credentials"},
        422: {"description": "Unprocessable content"}
    }
)
def login(
    response: Response,
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):


    try:
        # Authenticate submitted credentials
        user = authenticate_user(db, form_data.username, form_data.password)
    
    except InvalidCredentialsError:
        # Return a generic authentication error
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"}
        ) from None  

    # Generate JWT using the authenticated user'id 
    access_token = create_access_token(user_id=user.id)

    # Prevent caching of sensitive token responses
    response.headers["Cache-Control"] = "no-store"
    response.headers["Pragma"] = "no-cache"

    # Return the generated token
    return TokenResponse(access_token=access_token)


@router.get("/me", response_model=UserResponse, status_code=status.HTTP_200_OK)
def get_me(
    current_user: User = Depends(get_current_user)
):
    # Return the authenticated user's profile
    return current_user



# @router.get("/token-check")
# def token_check(
#     token: str = Depends(oauth2_scheme)
# ):

#     try:
#         # Verify JWT and extract user identity
#         user_id = decode_access_token(token)

#     except InvalidAccessTokenError:
#         # Reject invalid or expired tokens
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Invalid or expired access token",
#             headers={"WWW-Authenticate": "Bearer"}
#         ) from None

#     # Return verified token identity
#     return {
#         "authenticated_token": True,
#         "user_id": user_id
#     }



