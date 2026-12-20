# Task Management API

A multi-user REST API for managing personal tasks, built as the second hands-on project in a Python backend engineering learning roadmap.

> **Development status:** Planned / in development. The features and endpoints below describe the intended implementation, not completed functionality. Project 1 (Inventory API) serves as the foundation.

## Project objective

Extend the skills learned with FastAPI, Pydantic, SQLAlchemy and PostgreSQL by introducing relational database design, schema migrations, authentication, authorization and automated testing.

Each authenticated user will manage their own tasks. Access to another user's private tasks must be denied.

## Planned features

- User registration, login and current-user profile
- Password hashing and JWT-based authentication
- User-to-task one-to-many database relationship
- Ownership-based task authorization
- Create, retrieve, update and delete tasks
- Task status: `pending`, `in_progress`, `completed`
- Task priority: `low`, `medium`, `high`
- Optional task descriptions and due dates
- Task creation and modification timestamps
- Search, filtering, sorting and pagination
- Request and business-rule validation
- SQLAlchemy transaction handling and consistent error responses
- Alembic database migrations
- Application logging
- Automated API and authorization tests
- Interactive OpenAPI documentation

## Technology stack

| Technology | Purpose |
| --- | --- |
| Python | Backend programming language |
| FastAPI | REST API framework and dependency injection |
| Pydantic | Request validation and response serialization |
| SQLAlchemy | ORM, transactions and database access |
| PostgreSQL | Persistent relational database |
| Alembic | Database schema versioning and migrations |
| Uvicorn | ASGI application server |
| JWT and password-hashing libraries | Authentication and credential protection |
| pytest | Automated testing |
| HTTPX | HTTP clients and API testing |
| Swagger UI / OpenAPI | Interactive API documentation |

## Architecture

A layered modular application separates transport, validation, application logic and database persistence.

```text
Client / Swagger UI
        |
        v
FastAPI routes + dependencies
        |
        v
Pydantic request validation
+ authentication / authorization
        |
        v
Service layer
        |
        v
SQLAlchemy ORM + Session
        |
        v
PostgreSQL
```

The diagram is conceptual: FastAPI resolves dependencies and request validation before calling the endpoint function. Response schemas serialize the returned data.

### Target folder structure

The structure will be built incrementally; not every file needs to exist on day one.

```text
TaskManagementAPI/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── dependencies.py
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── task.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── auth.py
│   │   └── task.py
│   ├── router/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── user.py
│   │   └── task.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── user.py
│   │   └── task.py
│   └── security/
│       ├── __init__.py
│       ├── passwords.py
│       └── tokens.py
├── alembic/
├── alembic.ini
├── tests/
│   ├── conftest.py
│   ├── test_auth.py
│   └── test_tasks.py
├── .env
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

| Location | Responsibility |
| --- | --- |
| `app/main.py` | Application setup, router registration and shared handlers |
| `app/config.py` | Load environment-based settings |
| `app/database.py` | Engine, ORM base and session factory |
| `app/dependencies.py` | Request-scoped database and authentication dependencies |
| `app/models/` | ORM database table definitions |
| `app/schemas/` | API input and output data contracts |
| `app/router/` | HTTP routes, parameters and status codes |
| `app/services/` | Business logic and database operations |
| `app/security/` | Password hashing and token utilities |
| `alembic/` | Database schema migration scripts |
| `tests/` | Automated verification |

## Database design

One user may own many tasks. Each task belongs to one user:

```text
users.id (PK)  1 ───────── N  tasks.owner_id (FK)
```

### Users

| Field | Purpose |
| --- | --- |
| id | Primary key |
| username | Unique user name |
| email | Unique email address |
| hashed_password | Password hash (never returned through the API) |
| created_at | Account creation timestamp |

### Tasks

| Field | Purpose |
| --- | --- |
| id | Primary key |
| title | Task title |
| description | Optional task details |
| status | Pending, in progress or completed |
| priority | Low, medium or high |
| due_date | Optional deadline |
| owner_id | Foreign key referencing the user |
| created_at | Creation timestamp |
| updated_at | Last modification timestamp |

## Planned API reference

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| GET | /health | Verify that the application responds | Public |
| POST | /auth/register | Register a user | Public |
| POST | /auth/login | Authenticate a user and obtain a token | Public |
| GET | /users/me | Retrieve the current user | Required |
| POST | /tasks | Create an owned task | Required |
| GET | /tasks | List the current user's tasks | Required |
| GET | /tasks/{task_id} | Retrieve an owned task | Required |
| PUT | /tasks/{task_id} | Replace editable task details | Required |
| PATCH | /tasks/{task_id}/status | Update task status | Required |
| DELETE | /tasks/{task_id} | Delete an owned task | Required |

The health endpoint is an application liveness check only, not a database readiness check.

### Planned task listing parameters

`search`, `status`, `priority`, `due_date`, `sort_by`, `sort_order`, `page`, `limit`

### Example task response

```json
{
  "id": 1,
  "title": "Revise SQLAlchemy",
  "description": "Understand sessions and transactions",
  "status": "in_progress",
  "priority": "high",
  "due_date": "2026-12-25",
  "owner_id": 1,
  "created_at": "2026-12-20T10:00:00Z",
  "updated_at": "2026-12-20T10:00:00Z"
}
```

## Local development

### Initial setup (Windows PowerShell)

Open the project root in VS Code. Create the virtual environment and install initial dependencies:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install fastapi uvicorn
python -m pip freeze | Set-Content -Encoding ascii requirements.txt
```

After the FastAPI instance is created in `app/main.py`, start the development server:

```powershell
python -m uvicorn app.main:app --reload
```

- Health endpoint: <http://127.0.0.1:8000/health>
- Swagger UI: <http://127.0.0.1:8000/docs>
- OpenAPI schema: <http://127.0.0.1:8000/openapi.json>

Later tasks will install additional dependencies, configure a separate PostgreSQL database, introduce environment variables, run migrations and set up a dedicated test database. The setup instructions will be updated when those tasks are implemented.

## Development roadmap

- [ ] Project initialization and application health endpoint
- [ ] Database configuration and session management
- [ ] User and task ORM models, foreign keys and relationships
- [ ] Alembic migration setup
- [ ] Pydantic schemas
- [ ] Registration and password hashing
- [ ] Login, JWT and authentication dependencies
- [ ] User profile and task ownership enforcement
- [ ] Task CRUD operations
- [ ] Search, filtering, sorting and pagination
- [ ] Status changes and business validation
- [ ] Transaction handling, errors and logging
- [ ] Automated tests, including cross-user access denial
- [ ] HTTPX client practice and defensive security review
- [ ] Final documentation and verification

## Security and testing goals

- Never store plaintext passwords or expose password hashes.
- Keep database credentials and signing secrets out of version control.
- Identify task owners from the authenticated user, not a client-supplied owner ID.
- Ensure users cannot list, retrieve, edit or delete other users' tasks.
- Validate request data and return appropriate HTTP error codes.
- Use separate test data and verify successful, invalid and unauthorized requests.
- Document external integration exercises separately from the core task service.

## Author

Ankan Maity — Python backend engineering learning project.
