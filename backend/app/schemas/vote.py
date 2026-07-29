"""IdeaForge — Vote schemas."""
from pydantic import BaseModel


class VoteResponse(BaseModel):
    upvotes: int