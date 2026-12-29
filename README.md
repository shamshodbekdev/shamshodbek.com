# shamshodbek.com

> Personal Digital Identity · Life Journey · Software Engineering · Experiences · Thoughts

This repository contains the source code for [shamshodbek.com](https://shamshodbek.com) — a personal platform documenting my journey as a software engineer: who I am, what I build, what I learn, and how I grow over time.

## Vision

`shamshodbek.com` is not a portfolio. It is a **personal digital identity** — a living record of my life journey, engineering career, projects, writing, and experiences. In 2030, someone searching for me on Google should be able to see my full story: the first projects, the problems I faced, the decisions I made, and how I evolved.

## Architecture

This is a monorepo containing two applications:

| App | Path | Stack | Purpose |
|---|---|---|---|
| **Web** | `apps/web` | Next.js 16 (App Router), TypeScript, Tailwind CSS | Public site, SSR/ISR, i18n |
| **API** | `apps/api` | Django, Django REST Framework, PostgreSQL | Content API, admin panel |
Browser ──► Next.js (web) ──► Django REST API ──► PostgreSQL
▲
Django Admin

- **Content** is 100% database-driven and managed through the admin panel.
- **Languages:** English (default) and Uzbek.
- **Code, commits, docs, and issues** are written in English.

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.12+
- PostgreSQL 16+
- Docker (optional, for local services)

### Local development

```bash
# 1. Clone
git clone https://github.com/shamshodbekdev/shamshodbek.com.git
cd shamshodbek.com

# 2. Start services (PostgreSQL)
docker compose up -d db

# 3. Backend
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

# 4. Frontend (new terminal)
cd apps/web
npm install
npm run dev
    Web: http://localhost:3000

    API: http://localhost:8000/api/v1/

    Admin: http://localhost:8000/admin/

Documentation

    Architecture

    Design System

    Content Model

    API

Contributing

This is a personal project, but suggestions and issue reports are welcome. Please read CONTRIBUTING.md before opening an issue or pull request.
License

MIT © Shamshodbek

### 5. `docker-compose.yml` (root)

```yaml
services:
  db:
    image: postgres:16-alpine
    container_name: shamshodbek-db
    restart: unless-stopped
    environment:
      POSTGRES_DB: shamshodbek
      POSTGRES_USER: shamshodbek
      POSTGRES_PASSWORD: shamshodbek
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U shamshodbek -d shamshodbek"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data: