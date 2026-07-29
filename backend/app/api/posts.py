"""IdeaForge — Posts endpoints."""
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.post import Post
from app.models.user import User
from app.schemas.post import PostCreate, PostDetail, PostListItem
from app.schemas.comment import CommentResponse

router = APIRouter(prefix="/posts", tags=["posts"])


def _to_list_item(post: Post) -> PostListItem:
    """Map a Post DB model to the API contract shape."""
    return PostListItem(
        id=post.id,
        title=post.title,
        description=post.description,
        category=post.category,
        upvotes=post.upvote_count,
        createdAt=post.created_at,
        author=post.author_rel.name,
    )


@router.get("", response_model=list[PostListItem])
async def list_posts(db: AsyncSession = Depends(get_db)) -> list[PostListItem]:
    """Return active/pinned posts, pinned first, then newest."""
    result = await db.execute(
        select(Post)
        .where(Post.status.in_(["active", "pinned"]))
        .order_by(Post.status == "pinned", Post.created_at.desc())
    )
    posts = result.scalars().all()
    return [_to_list_item(p) for p in posts]


@router.post("", response_model=PostListItem, status_code=status.HTTP_201_CREATED)
async def create_post(
    payload: PostCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> PostListItem:
    """Create a new idea post. Requires login."""
    new_post = Post(
        user_id=current_user.id,
        title=payload.title,
        description=payload.description,
        category=payload.category.value,
    )
    db.add(new_post)
    await db.commit()
    await db.refresh(new_post, attribute_names=["author_rel"])
    return _to_list_item(new_post)


@router.get("/{post_id}", response_model=PostDetail)
async def get_post(post_id: uuid.UUID, db: AsyncSession = Depends(get_db)) -> PostDetail:
    """Return a single post with its comments."""
    result = await db.execute(select(Post).where(Post.id == post_id))
    post = result.scalars().first()
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")

    comments = [
        CommentResponse(
            id=c.id,
            text=c.text,
            author=c.author_rel.name,
            createdAt=c.created_at,
        )
        for c in post.comments
    ]

    return PostDetail(
        id=post.id,
        title=post.title,
        description=post.description,
        category=post.category,
        upvotes=post.upvote_count,
        createdAt=post.created_at,
        author=post.author_rel.name,
        status=post.status,
        comments=comments,
    )