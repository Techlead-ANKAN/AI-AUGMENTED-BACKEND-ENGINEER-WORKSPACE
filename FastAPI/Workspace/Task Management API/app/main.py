from fastapi import FastAPI

app = FastAPI(
    title="Task Management API",
    version="0.1.0"
)

# GET /health
@app.get("/health")
def get_health():
    return {
        "status": "healthy",
        "message": "Task Management API is running"
    }