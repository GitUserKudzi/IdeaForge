"""IdeaForge — Admin endpoints."""
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import require_admin
from app.db.session import get_db
from app.models.post import Post
from app.models.user import User
from app.schemas.admin import StatusUpdate

router = APIRouter(prefix="/posts", tags=["admin"])


@router.patch("/{post_id}/status")
async def update_post_status(
    post_id: uuid.UUID,
    payload: StatusUpdate,
    db: AsyncSession = Depends(get_db),
    current_admin: User = Depends(require_admin),
):
    """Update post status. Requires admin privileges."""
    result = await db.execute(select(Post).where(Post.id == post_id))
    post = result.scalars().first()
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")

    post.status = payload.status.value
    await db.commit()
    await db.refresh(post)

    return {"id": post.id, "status": post.status}
