from pydantic import BaseModel


class TokenResponse(BaseModel):

    access_token: str    # Generated JWT Access token
    token_type: str = "bearer" # Authentication Scheme
