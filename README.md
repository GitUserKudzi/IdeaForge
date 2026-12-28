<p align="center">
  <img src="docs/images/banner.png" alt="IdeaForge: async REST API with a framework-free web client. Python, FastAPI, SQLAlchemy, PostgreSQL, JavaScript, Docker" width="100%">
</p>

<p align="center">
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#repository-layout">Layout</a> ·
  <a href="#development">Development</a> ·
  <a href="#api">API</a>
</p>

A small full-stack app: posts, comments, votes and role-based moderation.

## Tech stack

| Layer | Technology |
|-------|------------|
| API | Python 3.12, [FastAPI](https://fastapi.tiangolo.com), Uvicorn |
| Data access | [SQLAlchemy 2](https://www.sqlalchemy.org) (async) with `asyncpg` |
| Database | PostgreSQL 16 |
| Migrations | [Alembic](https://alembic.sqlalchemy.org) |
| Validation and settings | Pydantic, `pydantic-settings` |
| Authentication | JWT bearer tokens (HS256), passwords hashed with bcrypt |
| Web client | HTML, CSS and JavaScript modules, with no framework and no build step |
| Containers | Docker, Docker Compose |

## Architecture

```mermaid
flowchart LR
    client[Web client<br>ES modules] -- "JSON + bearer token" --> routes
    subgraph api [FastAPI]
        routes[Routes] --> deps[Auth and roles]
        deps --> models[SQLAlchemy models]
    end
    models -- asyncpg --> db[(PostgreSQL)]
    alembic[Alembic] --> db
```

- **Async from end to end,** from the route handlers to the database driver.
- **Schemas are separate from models,** so the API's shape doesn't depend on the tables.
- **Roles are checked in shared dependencies** rather than in each route.
- **One API client.** All of the web client's requests go through `js/api.js`.

## Repository layout

```
├── backend/
│   ├── app/
│   │   ├── api/        Routes
│   │   ├── core/       Settings, security, shared dependencies
│   │   ├── db/         Engine and sessions
│   │   ├── models/     SQLAlchemy models
│   │   └── schemas/    Pydantic schemas
│   ├── alembic/        Migrations
│   └── docker-compose.yml
└── frontend/
    ├── index.html
    ├── styles.css
    └── js/             API client and screens
```

## Development

You need Docker and Python 3.

```bash
cd backend
cp .env.example .env         # then replace the values marked CHANGE
docker compose up --build -d
docker compose run --rm api alembic upgrade head
```

```bash
cd frontend
python3 -m http.server 5173
```

The client is on <http://localhost:5173> and the API on
<http://localhost:8000>, with interactive docs at `/docs`.

## API

| Method | Path | Access |
|--------|------|--------|
| `POST` | `/auth/register` | Allowed email domain |
| `POST` | `/auth/login` | Public |
| `GET` | `/posts` | Public |
| `POST` | `/posts` | Signed in |
| `GET` | `/posts/{id}` | Public |
| `POST` | `/posts/{id}/vote` | Signed in |
| `POST` | `/posts/{id}/comment` | Signed in |
| `PATCH` | `/posts/{id}/status` | Admin |
| `GET` | `/health` | Public |
