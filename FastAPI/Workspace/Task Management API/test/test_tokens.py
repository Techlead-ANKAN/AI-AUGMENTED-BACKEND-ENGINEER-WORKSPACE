from datetime import datetime, timedelta, timezone
import secrets
import jwt

from app.config import JWT_SECRET_KEY, JWT_ALGORITHM
from app.security.tokens import (
    create_access_token,
    decode_access_token,
    InvalidAccessTokenError
)


def is_rejected(token):
    try:
        decode_access_token(token)
        return False
    except InvalidAccessTokenError:
        return True


# Generate a valid token
valid_token = create_access_token(user_id=1)

payload = jwt.decode(
    valid_token,
    JWT_SECRET_KEY,
    algorithms=[JWT_ALGORITHM]
)

now = datetime.now(timezone.utc)

valid_claims = {
    "sub": "1",
    "iat": now,
    "exp": now + timedelta(minutes=30)
}

# Generate an expired token
expired_token = create_access_token(
    user_id=1,
    expires_delta=timedelta(seconds=-1)
)

# Tamper with the token signature
parts = valid_token.split(".")
replacement = "A" if parts[2][0] != "A" else "B"
parts[2] = replacement + parts[2][1:]
tampered_token = ".".join(parts)

# Generate a token using an incorrect secret key
wrong_key_token = jwt.encode(
    valid_claims,
    secrets.token_hex(32),
    algorithm=JWT_ALGORITHM
)

# Generate a token with a missing expiration claim
missing_claim_token = jwt.encode(
    {"sub": "1", "iat": now},
    JWT_SECRET_KEY,
    algorithm=JWT_ALGORITHM
)

# Generate a token containing an invalid user identity
invalid_subject_token = jwt.encode(
    {**valid_claims, "sub": "invalid"},
    JWT_SECRET_KEY,
    algorithm=JWT_ALGORITHM
)


tests = [
    (
        "Access token generation",
        isinstance(valid_token, str)
    ),
    (
        "Three-part JWT structure",
        len(valid_token.split(".")) == 3
    ),
    (
        "Correct user ID extraction",
        decode_access_token(valid_token) == 1
    ),
    (
        "Required claims verification",
        all(
            claim in payload
            for claim in ["sub", "iat", "exp"]
        )
    ),
    (
        "Default 30-minute expiration",
        payload["exp"] - payload["iat"] == 1800
    ),
    (
        "Expired token rejection",
        is_rejected(expired_token)
    ),
    (
        "Tampered token rejection",
        is_rejected(tampered_token)
    ),
    (
        "Incorrect signing key rejection",
        is_rejected(wrong_key_token)
    ),
    (
        "Missing required claim rejection",
        is_rejected(missing_claim_token)
    ),
    (
        "Invalid user identity rejection",
        is_rejected(invalid_subject_token)
    )
]


print("=" * 65)
print("TASK MANAGEMENT API - JWT SECURITY TESTS")
print("=" * 65)

passed = 0

for number, (name, result) in enumerate(tests, start=1):

    status = "PASS" if result else "FAIL"

    if result:
        passed += 1

    print(f"[{status}] Test {number:02d} - {name}")

print("=" * 65)
print(f"Total Tests : {len(tests)}")
print(f"Passed      : {passed}")
print(f"Failed      : {len(tests) - passed}")
print(f"Success Rate: {passed / len(tests) * 100:.0f}%")
print("=" * 65)

if passed == len(tests):
    print("ALL TESTS PASSED SUCCESSFULLY!")
else:
    print("SOME TESTS FAILED")
    raise SystemExit(1)