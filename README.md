# Trelloban — Modern Kanban Workspace

A production-grade Trello-style Kanban workspace: boards, lists and cards with drag-and-drop, persistent MySQL storage, and a monorepo full-stack architecture.

**Live demo:** https://clinquant-starship-7b9d1d.netlify.app
**Backend API:** https://trelloban-api.onrender.com (Render free tier — first load can take ~20 s while it wakes up)

![Screenshot](docs/screenshots/Trelloban-kanban-app-screenshot.png)

## What it does

Trelloban is a collaborative Kanban board app. Create boards, organise work into lists and cards, drag cards between lists, and track progress with checklists, labels, comments and activity — all persisted to a database, so boards survive a reload.

## Features

- Boards, lists and cards — create, edit, delete
- Drag-and-drop Kanban interactions (dnd-kit) with optimistic UI updates
- Card details: labels, members, attachments, comments, checklists with progress tracking
- Activity tracking on cards
- MySQL-backed persistence via Prisma — boards hydrate from the API
- Responsive UI for mobile, tablet and desktop

## Tech stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Zustand, dnd-kit
- **Backend:** Express.js, Prisma ORM, MySQL, REST API
- **Deployment:** Netlify (frontend), Render (backend API)

## Architecture

```text
Next.js frontend (Netlify) → Express REST API (Render) → MySQL (via Prisma)
```

```text
Trelloban/
├── apps/
│   ├── web/        → Next.js frontend
│   └── api/        → Express backend API
├── netlify.toml
├── package.json
└── tsconfig.base.json
```

## Run locally

```bash
git clone https://github.com/yadavshruti6/Trelloban-kanban-app.git
cd Trelloban-kanban-app
npm install
```

Set the database URL for the API (see `apps/api/.env.example` if present, otherwise create `apps/api/.env`):

```bash
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
```

Then build and start:

```bash
npm run build --workspace apps/web   # frontend build
npm run build                        # API build (Prisma generate + tsc)
```

## Tests

```bash
npm test   # in apps/api — 5/5 tests pass (verified 30 Nov 2026)
```

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
