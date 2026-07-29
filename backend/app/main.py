"""IdeaForge — FastAPI application entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.auth import router as auth_router
from app.api.posts import router as posts_router
from app.api.comments import router as comments_router
from app.api.votes import router as votes_router
from app.api.admin import router as admin_router



app = FastAPI(
    title="IdeaForge API",
    description="Internal idea-sharing platform for Smart Zambia — Office of the President",
    version="0.1.0",
)

# CORS — allow the React frontend origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(posts_router)
app.include_router(comments_router)
app.include_router(votes_router)
app.include_router(admin_router)

@app.get("/health", tags=["health"])
async def health_check():
    """Simple health check for load balancers and monitoring."""
    return {"status": "healthy", "service": "ideaforge-api"}
