# Backend Atlas • Edition 2

A local-first visual Python backend engineering handbook, organized around the learning path and independent of any one practice project.

## Start
1. Extract the ZIP into a new `library` folder.
2. Open `index.html` in a modern browser. You can also use VS Code Live Server if you prefer localhost.
3. Select a subject or use Ctrl+K to search. Select an individual concept and use the six tabs. The Project Building Guide and Cheat Sheet are near the top of the sidebar.

No package installation, backend server, CDN, API key or database is required to **read** the handbook. Official documentation links need internet access. Bookmark and checklist persistence depends on browser localStorage support (file:// policies vary).

## Coverage
- 13 subject libraries, 251 concept entries; the 157 original concepts plus 30 new core topics and 64 named HTTP status registrations.
- Python, HTTP Status Codes, FastAPI, Pydantic, PostgreSQL, SQLAlchemy, Alembic, Backend Patterns, Authentication, JWT, OWASP, pytest and HTTPX.
- Each concept has its own four-stage walkthrough, related concepts, six tabs, code or protocol exchange, outcome and pitfalls.
- Each subject has a project guide and cheat sheet, with optional case studies. The general guide is a 19-stage suggested architecture, not a mandatory layout for all projects.
- The HTTP status reference includes historical, reserved and temporary registrations as educational entries, not recommendations to emit them.
- This edition focuses on the core Python/FastAPI backend path and selected advanced concepts; it is not an exhaustive encyclopedia of every backend technology.

## Validation and limitations
- JavaScript syntax validated with Node.js; all 251 canonical search links, 617+ local asset/anchor references and original concept IDs checked; the complete guide entries and individual walkthroughs were checked structurally.
- Representative FastAPI examples executed using TestClient: 200, 201 (including Location), 204 (empty body), and 422 (query validation).
- Browser runtime rendering could not be tested in the available environment because the browser executable was missing; verify interactions in your own browser. No claim is made that every snippet was executed. Some examples require the surrounding application, database, dependencies or installed version. Local simulations are illustrative and do not execute Python or issue real HTTP calls.
- The uploaded original ZIP and the underlying practice project were not modified.

## Maintenance
Read AGENTS.md, BUILD_SPEC.md and UPDATE_PROMPT.md. Edit canonical content in the subject HTML files, then run `python assets/js/build_search_index.py` from the library root. No index rebuild is needed for ordinary reading.
