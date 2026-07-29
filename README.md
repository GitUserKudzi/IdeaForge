# IdeaForge — full stack

This zip contains the whole thing: the FastAPI/PostgreSQL backend and a
plain HTML/CSS/JS frontend wired to it via `fetch`. No build step, no
framework — open it in a browser once the backend is running.

```
ideaforge/
├── backend/     FastAPI + PostgreSQL API (as provided)
└── frontend/    Static site (index.html, styles.css, js/api.js, js/app.js)
```

## 1. Start the backend

```bash
cd backend
cp .env.example .env
docker-compose up --build
```

This runs Postgres + the API on **http://localhost:8000**. Migrations
aren't applied automatically, so run them once the containers are up
(this also runs the seed migration that creates the default admin
account):

```bash
docker-compose run api alembic upgrade head
```

## 2. Serve the frontend

The backend's CORS is locked to `http://localhost:5173` and
`http://localhost:3000` by default (see `backend/.env`). Serve the frontend
on one of those ports so the browser doesn't block the requests:

```bash
cd frontend
python3 -m http.server 5173
```

Then open **http://localhost:5173** in your browser.

If you'd rather use a different port, add it to `CORS_ORIGINS` in
`backend/.env` and restart the backend.

## 3. Log in

Seeded account (created by the backend's seed migration):

- **Email:** `admin@smartzambia.gov.zm`
- **Password:** `changeme123`

There's a "Use seeded admin account" button on the login screen that fills
these in for you. There's no seeded employee account — use "Create an
account" to register one (any `@smartzambia.gov.zm` email, 6+ character
password).

## What's actually live

Everything below calls the real API — nothing here is mocked:

- Login / registration (JWT-based, domain-restricted to `@smartzambia.gov.zm`)
- Idea feed (employee + admin), with search and category filtering
- Submitting a new idea
- Idea detail pages, with real comments
- Posting a comment
- Upvoting (toggles on the backend, exactly like the API contract)
- Admin status moderation (Active / Pinned / Archived / Deleted), from both
  the idea detail page and the admin panel table

## Known limitations (from the backend's actual API shape, not bugs)

- **`GET /posts` doesn't return `status`.** Only `GET /posts/:id` does. To
  show status badges and compute the "currently pinned" stat, the frontend
  fetches the detail of every visible post once per feed load. Fine at
  pilot scale; would want a dedicated list-with-status endpoint if the
  dataset grows.
- **`GET /posts` only ever returns active + pinned posts**, for everyone,
  admin included — there's no endpoint to list archived/deleted posts. The
  admin panel can still *change* a post's status (including archiving or
  deleting it), it just can't show you the archived/deleted list afterward
  without a backend addition.
- **Vote state isn't persisted per-user by the API** (`POST /posts/:id/vote`
  just returns the new total, not whether *you* voted). The "voted" pill
  is tracked client-side for the current browser session only, and resets
  on reload — the underlying vote count itself is always accurate and live.
- **"Approved projects" is a static preview.** The backend has no
  project-approval or sign-off concept at all, so that page intentionally
  isn't wired to anything — it's left as a design reference for a future
  feature.
- **Notifications and Profile** are still "coming soon" placeholders, same
  as before — no backend support for either yet.

## Security note

The seeded admin password and the backend's default `SECRET_KEY` in
`.env.example` are fine for local use but must be changed before any real
deployment — same note as before, just repeating it here since it's easy
to miss.
