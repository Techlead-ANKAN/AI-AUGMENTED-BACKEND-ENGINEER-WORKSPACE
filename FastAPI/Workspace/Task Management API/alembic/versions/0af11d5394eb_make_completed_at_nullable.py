"""make completed_at nullable

Revision ID: 0af11d5394eb
Revises: 439d19a9db31
Create Date: 2026-12-26 13:43:05.471488

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '0af11d5394eb'
down_revision: Union[str, Sequence[str], None] = '439d19a9db31'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:

    # Allow unfinished tasks to have no completion timestamp
    op.alter_column(
        "tasks",
        "completed_at",
        existing_type=sa.DateTime(timezone=True),
        existing_nullable=False,
        nullable=True
    )


def downgrade() -> None:

    # Restore the previous NOT NULL constraint
    op.alter_column(
        "tasks",
        "completed_at",
        existing_type=sa.DateTime(timezone=True),
        existing_nullable=True,
        nullable=False
    )
