
from datetime import datetime, timezone
from pydantic import ValidationError

from app.schemas.user import UserCreate, UserResponse
from app.schemas.task import TaskCreate, TaskUpdate
from app.models.user import User

passed = 0
failed = 0


# Execute a test and display its result
def run_test(number, name, test_function):
    global passed, failed

    try:
        test_function()
        print(f"[PASS] Test {number:02d} - {name}")
        passed += 1

    except Exception as error:
        print(f"[FAIL] Test {number:02d} - {name}")
        print(f"       Reason: {error}")
        failed += 1


# Verify that invalid input raises ValidationError
def expect_validation_error(function):
    try:
        function()
    except ValidationError:
        return

    raise AssertionError("Expected ValidationError was not raised")


# Test 01 - Valid user registration
def test_valid_user():
    user = UserCreate(
        username="  ankan  ",
        email="ankan@example.com",
        password="ExamplePassword123!"
    )

    assert user.username == "ankan"
    assert user.email == "ankan@example.com"


# Test 02 - Invalid email
def test_invalid_email():
    expect_validation_error(
        lambda: UserCreate(
            username="ankan",
            email="invalid-email",
            password="ExamplePassword123!"
        )
    )


# Test 03 - Default task values
def test_default_task():
    task = TaskCreate(title="Learn Alembic")
    data = task.model_dump(mode="json")

    assert data == {
        "title": "Learn Alembic",
        "description": None,
        "status": "pending",
        "priority": "medium",
        "due_date": None
    }


# Test 04 - Invalid task status
def test_invalid_status():
    expect_validation_error(
        lambda: TaskCreate(
            title="Learn FastAPI",
            status="finished"
        )
    )


# Test 05 - Whitespace-only title
def test_blank_title():
    expect_validation_error(
        lambda: TaskCreate(title="     ")
    )

    expect_validation_error(
        lambda: TaskUpdate(title="     ")
    )


# Test 06 - Partial task update
def test_partial_update():
    update = TaskUpdate(priority="high")

    data = update.model_dump(
        exclude_unset=True,
        mode="json"
    )

    assert data == {"priority": "high"}
    assert TaskUpdate().model_dump(exclude_unset=True) == {}


# Test 07 - Reject null for non-nullable fields
def test_invalid_null():
    for field in ["title", "status", "priority"]:
        expect_validation_error(
            lambda: TaskUpdate(**{field: None})
        )


# Test 08 - Clear optional fields
def test_optional_null():
    update = TaskUpdate(due_date=None)

    assert update.model_dump(exclude_unset=True) == {
        "due_date": None
    }

    update = TaskUpdate(description=None)

    assert update.model_dump(exclude_unset=True) == {
        "description": None
    }


# Test 09 - Prevent password exposure
def test_password_exposure():
    fields = set(UserResponse.model_fields.keys())

    assert fields == {
        "username",
        "email",
        "id",
        "created_at"
    }

    assert "password" not in fields
    assert "hashed_password" not in fields


# Test 10 - SQLAlchemy ORM compatibility
def test_orm_compatibility():
    db_user = User(
        id=1,
        username="ankan",
        email="ankan@example.com",
        hashed_password="dummy-hash",
        created_at=datetime.now(timezone.utc)
    )

    response = UserResponse.model_validate(db_user)
    data = response.model_dump()

    assert data["id"] == 1
    assert data["username"] == "ankan"
    assert "hashed_password" not in data
    assert "password" not in data


# Run all tests
if __name__ == "__main__":

    print("\n" + "=" * 65)
    print("       TASK MANAGEMENT API - SCHEMA VALIDATION TESTS")
    print("=" * 65 + "\n")

    run_test(1, "Valid user registration", test_valid_user)
    run_test(2, "Invalid email rejection", test_invalid_email)
    run_test(3, "Default task values", test_default_task)
    run_test(4, "Invalid task status rejection", test_invalid_status)
    run_test(5, "Whitespace-only title rejection", test_blank_title)
    run_test(6, "Partial task update", test_partial_update)
    run_test(7, "Non-nullable field protection", test_invalid_null)
    run_test(8, "Optional field clearing", test_optional_null)
    run_test(9, "Password exposure prevention", test_password_exposure)
    run_test(10, "SQLAlchemy ORM compatibility", test_orm_compatibility)

    print("\n" + "=" * 65)
    print(f"Total Tests : {passed + failed}")
    print(f"Passed      : {passed}")
    print(f"Failed      : {failed}")
    print(f"Success Rate: {passed / (passed + failed) * 100:.0f}%")
    print("=" * 65)

    if failed == 0:
        print("\nALL TESTS PASSED SUCCESSFULLY!")
    else:
        print("\nSOME TESTS FAILED. REVIEW THE ERRORS.")
        raise SystemExit(1)
