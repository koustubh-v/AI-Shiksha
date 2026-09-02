# Contributing to AI Shiksha

Thank you for contributing to AI Shiksha. Please follow these guidelines to keep the monorepo consistent and reliable.

## Branch & Commit Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) with an optional scope referencing the affected area:

- `feat(courses): ...` — new functionality
- `fix(auth): ...` — bug fixes
- `refactor(users): ...` — structural improvements with no behavior change
- `test(backend): ...` / `test(frontend): ...` — unit or integration tests
- `docs(api): ...` — documentation and JSDoc updates
- `chore: ...` — maintenance, tooling, and cleanup

## Local Verification

Before pushing changes, verify the affected workspace:

### Backend (`Backend/`)
```bash
npm test
npm run build
```

### Frontend (`Frontend/`)
```bash
npm test
npm run build
```

## Coding Standards

- Follow the rules documented in [`AI_GUIDELINES.md`](./AI_GUIDELINES.md).
- Avoid leaving debug `console.log` statements in committed code; use NestJS `Logger` on the backend.
- Scope franchise queries strictly by `franchise_id` unless the caller holds `Role.SUPER_ADMIN`.
- Write unit tests for new services, guards, API clients, and utility helpers.
