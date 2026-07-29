# IdeaForge Backend

IdeaForge is an internal idea-sharing platform for Smart Zambia (Office of the President). This repository contains the FastAPI backend, which provides endpoints for user authentication, posting ideas, commenting, upvoting, and administrative moderation.

## Tech Stack
* **Framework:** FastAPI
* **Database:** PostgreSQL (with Asyncpg)
* **Migrations:** Alembic
* **Authentication:** JWT (JSON Web Tokens)
* **Containerization:** Docker & Docker Compose

---

## Getting Started (Local Development)

The backend is fully containerized, making local setup incredibly simple. You do not need to install Python or PostgreSQL directly on your machine.

### Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 1. Environment Setup
Copy the example environment file to create your local `.env` configuration:
```bash
cp .env.example .env
```
*(On Windows PowerShell, use `Copy-Item .env.example .env`)*

### 2. Start the Application
Run the following command in the root of the project to build and start the database and API containers in the background:
```bash
docker compose up --build -d
```

### 3. Apply Database Migrations
Once the containers are running, you need to set up the database tables and seed the default admin user. 

If you have Python installed locally in a virtual environment:
```bash
alembic upgrade head
```
*(If you are running everything strictly through Docker, you can run the migration inside the API container).*

---

## API Documentation & Testing

FastAPI automatically generates an interactive Swagger UI documentation page based on the API contract.

Once the app is running, navigate to:
**👉 http://localhost:8000/docs**

Here you can view all available endpoints, their required JSON shapes, and test requests directly from your browser.

### Default Admin Account
A default admin account is seeded into the database during the migration phase so you can test administrative features (like pinning/archiving posts) immediately.

* **Email:** `admin@smartzambia.gov.zm`
* **Password:** `changeme123`

To test authenticated routes in the Swagger UI, click the **"Authorize"** button at the top right and log in using these credentials.

---

## Notes for Frontend Development

* **CORS:** Cross-Origin Resource Sharing is pre-configured to allow requests from `http://localhost:5173` (Vite's default port) and `http://localhost:3000` (Next.js/React default port).
* **API Prefix:** All API endpoints are mounted at the root path (e.g. `http://localhost:8000/auth/login`, `http://localhost:8000/posts`).
* **Authentication:** When logging in via `/auth/login`, the API returns a JWT token. You must attach this token to the `Authorization` header as `Bearer <token>` for all protected endpoints.
