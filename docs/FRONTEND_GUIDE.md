# Frontend Architecture & Testing Guide

Guide to the React/Vite client located under `Frontend/`.

## Directory Conventions

- `src/lib/api.ts`: Configured Axios instance with authentication and franchise domain headers, plus domain API wrappers.
- `src/lib/api/*.ts`: Feature-scoped API service modules (`certificatesService`, `dashboardService`, `enrollmentService`, `footerSettingsService`, `leaderboardService`, `pagesService`, `razorpayService`, `supportService`, `transactionsService`).
- `src/services/admin.service.ts`: Super Admin and platform analytics API wrapper.
- `src/hooks/`: Reusable state hooks (`useHistory`, `useIsMobile`) and React Query data hooks.
- `src/components/`: UI primitives (`ui/`), course builder widgets, learning viewers, and layout shells.

## Testing with Vitest

- Co-locate unit tests next to their source file as `*.test.ts` or `*.test.tsx`.
- Run all frontend unit tests with `npm test` inside `Frontend/`.
- Mock the shared Axios client (`@/lib/api` or `../api`) with `vi.mock` to keep service tests fast and deterministic.
- Wrap router-dependent components such as `NavLink` in `MemoryRouter`.
