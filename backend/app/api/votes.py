"""IdeaForge — Votes endpoints."""
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.post import Post
from app.models.user import User
from app.models.vote import Vote
from app.schemas.vote import VoteResponse

router = APIRouter(prefix="/posts", tags=["votes"])


@router.post("/{post_id}/vote", response_model=VoteResponse)
async def toggle_vote(
    post_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> VoteResponse:
    """Toggle an upvote on a post: add if not voted, remove if already voted."""
    result = await db.execute(select(Post).where(Post.id == post_id))
    post = result.scalars().first()
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")

    existing_vote = await db.execute(
        select(Vote).where(Vote.post_id == post_id, Vote.user_id == current_user.id)
    )
    existing_vote = existing_vote.scalars().first()

    if existing_vote is not None:
        # Already voted — remove the vote (un-upvote)
        await db.delete(existing_vote)
        post.upvote_count = max(0, post.upvote_count - 1)
    else:
        # Not voted yet — add the vote
        new_vote = Vote(post_id=post_id, user_id=current_user.id)
        db.add(new_vote)
        post.upvote_count += 1

    await db.commit()
    await db.refresh(post)

    return VoteResponse(upvotes=post.upvote_count)