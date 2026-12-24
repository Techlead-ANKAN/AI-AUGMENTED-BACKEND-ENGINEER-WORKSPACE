from datetime import datetime, timedelta, timezone  # Date, time, duration and UTC handling
import jwt                                         # JWT generation and verification
from jwt.exceptions import InvalidTokenError       # Handles invalid JWT exceptions

# Import JWT configuration from the application settings
from app.config import (
    JWT_SECRET_KEY,                # Secret key for signing and verification
    JWT_ALGORITHM,                 # Signing algorithm (HS256)
    ACCESS_TOKEN_EXPIRE_MINUTES    # Default token lifetime
)


# Custom exception for invalid or expired access tokens
class InvalidAccessTokenError(Exception):
    pass


# ============================================================
# JWT ACCESS TOKEN GENERATION
# ============================================================

def create_access_token(
    user_id: int,                           # ID of the authenticated user
    expires_delta: timedelta | None = None  # Optional custom token lifetime
) -> str:                                   # Returns the signed JWT string

    # Obtain the current UTC timestamp
    now = datetime.now(timezone.utc)

    # Use the configured lifetime if no custom duration is provided
    if expires_delta is None:
        expires_delta = timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )

    # Calculate the exact time when the token expires
    expire = now + expires_delta

    # Prepare the claims carried inside the JWT
    payload = {
        "sub": str(user_id),   # Subject: identifies the user
        "iat": now,            # Issued at: token creation time
        "exp": expire          # Expiration: token validity deadline
    }

    # Encode the payload and cryptographically sign the token
    return jwt.encode(
        payload,                   # Data to encode
        JWT_SECRET_KEY,            # Key used to generate the signature
        algorithm=JWT_ALGORITHM    # Algorithm used for signing
    )


# ============================================================
# JWT ACCESS TOKEN VERIFICATION
# ============================================================

def decode_access_token(token: str) -> int:  # Returns the verified user ID

    try:
        # Verify the signature, expiration and required claims
        payload = jwt.decode(
            token,                                      # Incoming JWT
            JWT_SECRET_KEY,                             # Key for signature verification
            algorithms=[JWT_ALGORITHM],                 # Allowed signing algorithm
            options={"require": ["sub", "iat", "exp"]}   # Mandatory JWT claims
        )

        # Retrieve the user identity from the decoded payload
        subject = payload["sub"]

        # Ensure the subject is a string as required by JWT
        if not isinstance(subject, str):
            raise ValueError("Invalid token subject")

        # Convert the subject back to an integer database ID
        user_id = int(subject)

        # Reject zero or negative user IDs
        if user_id <= 0:
            raise ValueError("Invalid user ID")

        # Return the verified user identity
        return user_id

    # Handle JWT verification failures and invalid user ID values
    except (InvalidTokenError, ValueError):

        # Raise a consistent application-level exception
        # 'from None' suppresses the original exception chain
        raise InvalidAccessTokenError(
            "Invalid or expired access token"
        ) from None