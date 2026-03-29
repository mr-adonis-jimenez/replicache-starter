# Replicache Todo App

A collaborative, real-time todo application built with [Replicache](https://replicache.dev), [Next.js](https://nextjs.org), and [Supabase](https://supabase.com).

## Features

- **Real-time collaboration** - Multiple users see changes instantly
- **Optimistic UI** - All interactions are instant, no loading spinners
- **Offline resilience** - Works offline, syncs when back online
- **Priority levels** - Assign low/medium/high priority to todos
- **Due dates** - Set optional due dates with overdue highlighting
- **Tags/categories** - Organize todos with comma-separated tags
- **Search & filter** - Filter by text, priority, or tag
- **Keyboard shortcuts** - Enter to submit, Escape to cancel
- **Clear completed** - One-click cleanup of done items

## Tech Stack

- **Framework:** Next.js 14 (Pages Router)
- **Language:** TypeScript 5 (strict mode)
- **Sync:** Replicache 15 for real-time multiplayer sync
- **Database:** PostgreSQL via Supabase
- **Validation:** Zod runtime schemas
- **Testing:** Vitest
- **Linting:** ESLint with @typescript-eslint
- **Formatting:** Prettier
- **CI/CD:** GitHub Actions

## Architecture

```
Client (React) <-> Replicache (local cache) <-> Server (Next.js API) <-> PostgreSQL (Supabase)
```

- **Mutators** (`src/mutators.ts`) define all data operations. They run both client-side (optimistically) and server-side (authoritatively).
- **Todo type** (`src/todo.ts`) defines the domain model with Zod validation schemas.
- **Components** (`src/components/`) are pure UI — all data flows through Replicache subscriptions.
- The server uses `replicache-nextjs` to handle the sync protocol automatically.

## Setup

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project (or local PostgreSQL)
- A [Replicache license key](https://replicache.dev)

### Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_REPLICACHE_LICENSE_KEY` | Your Replicache license key |
| `DATABASE_URL` | PostgreSQL connection string |

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Docker

```bash
# Set your Replicache license key
export NEXT_PUBLIC_REPLICACHE_LICENSE_KEY=your-key-here

# Start app + PostgreSQL
docker compose up --build
```

### Production Build

```bash
npm run build
npm start
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run format` | Format code with Prettier |

## Deployment

### Render

The included `render.yaml` configures deployment on [Render](https://render.com). Set your `NEXT_PUBLIC_REPLICACHE_LICENSE_KEY` environment variable in the Render dashboard.

### Vercel

Deploy to Vercel and set the environment variables in your project settings. The `DATABASE_URL` should point to your Supabase PostgreSQL instance.

## License

MIT
