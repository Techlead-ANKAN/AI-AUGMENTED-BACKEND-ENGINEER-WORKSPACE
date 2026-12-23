from app.security.passwords import hash_password, verify_password

password = "ExamplePassword123!"

hash_one = hash_password(password)
hash_two = hash_password(password)

tests = [
    (
        "Password hashing",
        isinstance(hash_one, str) and hash_one != password
    ),
    (
        "Argon2id algorithm",
        hash_one.startswith("$argon2id$")
    ),
    (
        "Correct password verification",
        verify_password(password, hash_one) is True
    ),
    (
        "Incorrect password rejection",
        verify_password("WrongPassword", hash_one) is False
    ),
    (
        "Random salt verification",
        hash_one != hash_two
    ),
    (
        "Second hash verification",
        verify_password(password, hash_two) is True
    ),
    (
        "Database column compatibility",
        len(hash_one) <= 255
    )
]

passed = 0

print("\nTASK MANAGEMENT API - PASSWORD SECURITY TESTS")
print("=" * 60)

for number, (name, result) in enumerate(tests, start=1):

    if result:
        print(f"[PASS] Test {number:02d} - {name}")
        passed += 1
    else:
        print(f"[FAIL] Test {number:02d} - {name}")

print("=" * 60)
print(f"Total Tests : {len(tests)}")
print(f"Passed      : {passed}")
print(f"Failed      : {len(tests) - passed}")
print(f"Success Rate: {passed / len(tests) * 100:.0f}%")

if passed == len(tests):
    print("\nALL TESTS PASSED SUCCESSFULLY!")
else:
    raise SystemExit(1)