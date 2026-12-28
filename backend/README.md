# Backend

FastAPI service with PostgreSQL. The [main README](../README.md) covers the
stack, the layout and the endpoints.

## Run it

```bash
cp .env.example .env         # then replace the values marked CHANGE
docker compose up --build -d
docker compose run --rm api alembic upgrade head
```

The API is on <http://localhost:8000>, with Swagger UI at `/docs`. The code is
mounted into the container, so changes reload on save.

## Settings

| Variable | What it does |
|----------|--------------|
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Create the database container |
| `DATABASE_URL` | Connection string. Must match the three above |
| `SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES` | Sign and expire tokens |
| `ADMIN_EMAIL`, `ADMIN_NAME`, `ADMIN_PASSWORD` | First admin account, created by migration `0002` |
| `ALLOWED_EMAIL_DOMAIN` | Domain that may register |
| `CORS_ORIGINS` | Comma-separated origins that may call the API |

## Migrations

```bash
docker compose run --rm api alembic revision --autogenerate -m "describe the change"
docker compose run --rm api alembic upgrade head
```

## Authentication

`POST /auth/login` returns a JWT. Send it as `Authorization: Bearer <token>`.
