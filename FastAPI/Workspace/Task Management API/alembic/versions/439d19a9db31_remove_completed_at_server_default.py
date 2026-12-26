"""remove completed_at server default

Revision ID: 439d19a9db31
Revises: 4f53d1cc9183
Create Date: 2026-12-26 13:39:27.152061

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# Revision identifiers used by Alembic
revision: str = '439d19a9db31'
down_revision: Union[str, Sequence[str], None] = '4f53d1cc9183'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Remove the automatic completion timestamp."""

    op.alter_column(
        "tasks",
        "completed_at",
        existing_type=sa.DateTime(timezone=True),
        existing_nullable=True,
        server_default=None
    )


def downgrade() -> None:
    """Restore the previous server default."""

    op.alter_column(
        "tasks",
        "completed_at",
        existing_type=sa.DateTime(timezone=True),
        existing_nullable=True,
        server_default=sa.text("now()")
    )