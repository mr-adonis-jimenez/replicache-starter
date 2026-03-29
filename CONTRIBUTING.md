# Contributing

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure environment variables
4. Start the dev server: `npm run dev`

## Code Standards

- **TypeScript** with strict mode enabled (`noUncheckedIndexedAccess`, `strict: true`)
- **ESLint** with `@typescript-eslint` for linting
- **Prettier** for formatting (run `npm run format`)
- **Zod** for runtime validation of all mutator inputs

## Making Changes

1. Create a feature branch from `main`
2. Make your changes
3. Ensure all checks pass:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```
4. Submit a pull request

## Project Structure

```
pages/              # Next.js pages and API routes
  api/replicache/   # Replicache sync endpoint
  list/[id].tsx     # Todo list page
  index.tsx         # Entry point (creates new list)
src/
  app.tsx           # Main app component
  todo.ts           # Todo type definitions and Zod schemas
  mutators.ts       # Replicache mutator functions
  components/       # React UI components
tests/              # Vitest test files
```

## Replicache Architecture

Mutators in `src/mutators.ts` run on both client and server:
- **Client-side:** Runs immediately for instant UI feedback
- **Server-side:** Re-runs against the database to resolve conflicts

When adding new features, define the mutator function and register it in the `mutators` object. The same function is used by both the client (`[id].tsx`) and the server (`pages/api/replicache/[op].ts`).

## Testing

Tests are written with Vitest. Run them with:

```bash
npm test           # Single run
npm run test:watch # Watch mode
```

Tests focus on schema validation and mutator logic using mock transactions.
