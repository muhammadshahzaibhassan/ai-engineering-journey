# Habit Tracker (MERN)

A simple habit tracker webapp: add habits, mark days done/not done, view a monthly calendar per habit.

- **client** — React 18 + Vite + Tailwind (light palette, minimal UI)
- **server** — Express + Mongoose (MongoDB)
- **idea/prd.md** — product requirements

## Option 1: Run locally (no Docker)

Requirements: Node.js 20+, npm, MongoDB running locally (default `mongodb://localhost:27017`).

1. `npm install` (at repo root; uses workspaces)
2. Start MongoDB (e.g. `mongod` or install `mongodb-org` on Ubuntu, or Docker with `mongo` image)
3. `npm run dev -w server` (server on http://localhost:5000)
4. `npm run dev -w client` (client on http://localhost:5173; Vite proxies `/api` to :5000)

### Install MongoDB on Ubuntu

```bash
sudo apt update
sudo apt install -y mongodb-org   # requires adding MongoDB's repo first
# or: sudo snap install mongodb --classic
# or use docker: docker run -d -p 27017:27017 mongo:7
```

## Option 2: Run with Docker Compose (all services)

1. Install Docker (see below).
2. `docker compose up --build`
3. App at http://localhost:5173 (client), API at http://localhost:5000 (proxy `/api`).

### Install Docker

Debian/Ubuntu:

```bash
sudo apt update
sudo apt install -y ca-certificates curl
curl -fsSL https://get.docker.com | sudo sh
```

Or install the Docker Desktop (Mac/Windows). Then start Docker and verify with `docker --version`.

## Notes

- The client dev server proxies `/api` → `http://localhost:5000`.
- `npm audit` currently reports vulnerabilities in dependencies; run `npm audit fix` (and `npm audit fix --force` if needed) when convenient.
