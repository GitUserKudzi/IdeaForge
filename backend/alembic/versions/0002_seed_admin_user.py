"""seed default admin user

Revision ID: 0002
Revises: 0001
Create Date: 2026-07-08

"""
import os
import uuid
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql
import bcrypt
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# revision identifiers, used by Alembic.
revision: str = "0002"
down_revision: Union[str, None] = "0001"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

# Default admin credentials from environment
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@smartzambia.gov.zm")
ADMIN_NAME = os.getenv("ADMIN_NAME", "System Admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")

if not ADMIN_PASSWORD:
    raise RuntimeError(
        "ADMIN_PASSWORD environment variable must be set to run the admin seed migration. "
        "Please ensure it is set in your environment or .env file."
    )


def upgrade() -> None:
    users_table = sa.table(
        "users",
        sa.column("id", postgresql.UUID(as_uuid=True)),
        sa.column("email", sa.String),
        sa.column("name", sa.String),
        sa.column("password_hash", sa.String),
        sa.column("role", sa.String),
    )
    # Hash password using native bcrypt
    hashed_password = bcrypt.hashpw(
        ADMIN_PASSWORD.encode("utf-8"), bcrypt.gensalt()
    ).decode("utf-8")

    op.bulk_insert(
        users_table,
        [
            {
                "id": str(uuid.uuid4()),
                "email": ADMIN_EMAIL,
                "name": ADMIN_NAME,
                "password_hash": hashed_password,
                "role": "admin",
            }
        ],
    )


def downgrade() -> None:
    op.execute(
        sa.text(f"DELETE FROM users WHERE email = '{ADMIN_EMAIL}'")
    )
