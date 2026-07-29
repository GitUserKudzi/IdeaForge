"""IdeaForge — SQLAlchemy declarative base with Alembic-friendly naming conventions."""

from sqlalchemy.orm import DeclarativeBase
from sqlalchemy import MetaData

# Explicit naming conventions so Alembic auto-generates predictable constraint names.
# This avoids issues when downgrading/upgrading migrations across different environments.
convention = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}


class Base(DeclarativeBase):
    metadata = MetaData(naming_convention=convention)
