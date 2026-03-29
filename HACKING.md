# Development Notes

This project was originally forked from the [Replicache Todo template](https://github.com/rocicorp/replicache-todo) and has since been significantly enhanced with additional features, testing, and tooling.

## Key Differences from Upstream

- Upgraded to Next.js 14, React 18, TypeScript 5
- Added Zod validation for all mutator inputs
- Enhanced Todo model with priority, due dates, and tags
- Added search/filter functionality
- Added Vitest test suite
- Added GitHub Actions CI/CD
- Added Docker support
- Replaced nanoid with `crypto.randomUUID()`

## Quick Reference

- Mutators: `src/mutators.ts`
- Domain types + schemas: `src/todo.ts`
- Components: `src/components/`
- API handler: `pages/api/replicache/[op].ts`
- Tests: `tests/`
