"""IdeaForge — Post model."""

import enum
import uuid
from datetime import datetime

from sqlalchemy import String, Text, Integer, DateTime, ForeignKey, Enum, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class CategoryEnum(str, enum.Enum):
    """Fixed categories for idea posts."""
    technology = "technology"
    policy = "policy"
    operations = "operations"
    other = "other"


class Post(Base):
    __tablename__ = "posts"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[CategoryEnum] = mapped_column(
        Enum(CategoryEnum, name="categoryenum", create_constraint=True),
        nullable=False,
    )
    upvote_count: Mapped[int] = mapped_column(Integer, default=0)
    status: Mapped[str] = mapped_column(
        String(50), default="active"
    )  # active | archived | pinned | deleted
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    # Relationships
    author_rel = relationship("User", back_populates="posts", lazy="joined")
    comments = relationship(
        "Comment", back_populates="post_rel", lazy="selectin", cascade="all, delete-orphan"
    )
    votes = relationship(
        "Vote", back_populates="post_rel", lazy="selectin", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Post {self.title[:40]}>"
