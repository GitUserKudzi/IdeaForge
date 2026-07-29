"""IdeaForge — Post schemas."""
import uuid
from datetime import datetime
from enum import Enum

from pydantic import BaseModel, field_validator


class CategoryEnum(str, Enum):
    technology = "technology"
    policy = "policy"
    operations = "operations"
    other = "other"


class PostCreate(BaseModel):
    title: str
    description: str
    category: CategoryEnum

    @field_validator("title")
    @classmethod
    def title_must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Title cannot be empty or only whitespace")
        return v.strip()

    @field_validator("description")
    @classmethod
    def description_must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Description cannot be empty or only whitespace")
        return v.strip()


class PostListItem(BaseModel):
    """Shape returned by GET /posts — matches the locked API contract."""
    id: uuid.UUID
    title: str
    description: str
    category: CategoryEnum
    upvotes: int
    createdAt: datetime
    author: str

    model_config = {"from_attributes": True}


class PostDetail(PostListItem):
    """Shape returned by GET /posts/:id — adds status and comments."""
    status: str
    comments: list["CommentResponse"] = []


# Imported at the bottom to avoid circular import with comment.py
from app.schemas.comment import CommentResponse  # noqa: E402
PostDetail.model_rebuild()