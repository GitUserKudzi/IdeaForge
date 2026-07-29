"""IdeaForge — Admin schemas."""
from enum import Enum

from pydantic import BaseModel


class PostStatusEnum(str, Enum):
    active = "active"
    pinned = "pinned"
    archived = "archived"
    deleted = "deleted"


class StatusUpdate(BaseModel):
    status: PostStatusEnum
