"""IdeaForge — Comment schemas."""
import uuid
from datetime import datetime

from pydantic import BaseModel, field_validator


class CommentCreate(BaseModel):
    text: str

    @field_validator("text")
    @classmethod
    def text_must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Comment text cannot be empty or only whitespace")
        return v.strip()


class CommentResponse(BaseModel):
    """Shape returned alongside a post — matches the locked API contract."""
    id: uuid.UUID
    text: str
    author: str
    createdAt: datetime

    model_config = {"from_attributes": True}