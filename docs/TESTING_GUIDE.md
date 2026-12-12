# Testing Guide

AI Shiksha maintains unit tests across both workspaces.

## Backend (`Backend/`)

- **Runner:** Jest (`ts-jest`)
- **Location:** Co-located `*.spec.ts` files under `src/`
- **Commands:**
  ```bash
  npm test            # Run all unit tests
  npm run test:cov    # Generate coverage report in coverage/
  npm run test:e2e    # Run end-to-end tests in test/
  ```
- **Guidelines:** Mock `PrismaService`, `MailService`, and payment SDKs via `Test.createTestingModule`. Test authorization and franchise-isolation rules alongside happy paths.

## Frontend (`Frontend/`)

- **Runner:** Vitest with jsdom and React Testing Library
- **Location:** Co-located `*.test.ts` and `*.test.tsx` files under `src/`
- **Commands:**
  ```bash
  npm test            # Single run across all test files
  npm run test:watch  # Watch mode for local development
  ```
- **Guidelines:** Mock Axios clients (`@/lib/api` or `../api`) with `vi.mock`. Wrap router components in `MemoryRouter`.
