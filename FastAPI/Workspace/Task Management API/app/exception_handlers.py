import logging

from fastapi import Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError


logger = logging.getLogger(__name__)


async def database_exception_handler(
    request: Request,
    exc: SQLAlchemyError
):

    # Record the error without exposing sensitive database details
    logger.error(
        "Database operation failed | method=%s | error_type=%s",
        request.method,
        type(exc).__name__
    )

    # Return a controlled error response to the client
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": "An unexpected database error occurred"
        }
    )