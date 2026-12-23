from pwdlib import PasswordHash

# Initialize the recommended password hashing configuration
password_hash = PasswordHash.recommended()

# Convert a plaintext password into a secure hash
def hash_password(password: str) -> str:
    return password_hash.hash(password)

# Verify a plaintext password  against its stored hash
def verify_password(plain_password: str, hashed_password: str) -> bool:
    return password_hash.verify(plain_password, hashed_password)