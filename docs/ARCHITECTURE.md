# System Architecture

AI Shiksha is organized as a multi-tenant Learning Management System monorepo consisting of three components.

## Components

| Component | Directory | Stack | Purpose |
| --- | --- | --- | --- |
| Backend API | `Backend/` | NestJS 11, Prisma, PostgreSQL, Redis | REST API, RBAC, billing, AI orchestration, certificates |
| Frontend SPA | `Frontend/` | React 18, Vite, TypeScript, Tailwind CSS, Shadcn UI | Learner, Instructor, Admin, and Super Admin portals |
| Video Service | `Automize/` | Python, FastAPI, FFmpeg | Asynchronous video compression microservice |

## Request Lifecycle & Multi-Tenancy

1. Incoming requests pass through `TenantMiddleware`, which resolves the franchise using `x-franchise-domain`, `custom-franchise-domain`, or the request hostname.
2. Matching active franchises attach `tenantId` and `tenantBranding` onto the request context.
3. System domains (`localhost`, `127.0.0.1`, configured `SYSTEM_DOMAINS`, or `FRONTEND_URL`) are permitted without a franchise record to support Super Admin operations.
4. `RolesGuard` enforces role-based access control using `@Roles(...)` metadata, allowing `SUPER_ADMIN` to bypass scoped role checks.
5. `OptionalJwtAuthGuard` attaches `req.user` when a valid token is present without rejecting anonymous visitors on public catalog routes.

## Backend Module Groups

- **Identity & Access:** `auth`, `users`, `students`, `instructors`, `franchises`, `admin`
- **Curriculum & Learning:** `categories`, `tags`, `courses`, `modules`, `sections`, `lessons`, `enrollments`, `completions`
- **Assessment & Engagement:** `quizzes`, `assignments`, `qa`, `reviews`, `feedback`, `announcements`, `leaderboard`, `support`
- **Commerce & Billing:** `cart`, `coupons`, `payments`, `razorpay`, `transactions`, `invoices`
- **Media, AI & Output:** `upload`, `ai`, `certificates`, `certificate-templates`, `mail`
- **Platform & Analytics:** `analytics`, `reports`, `seo`, `pages`, `footer-settings`, `system-settings`

## Frontend Layers

- `src/pages/` — Route-level views grouped by portal (`admin/`, `instructor/`, `student/`, `dashboard/`, `learn/`, `course/`)
- `src/components/` — Reusable UI primitives (`ui/`) and domain widgets (`course-builder/`, `learn/`, `certificates/`, `admin/`)
- `src/lib/` — Axios client (`api.ts`), domain API modules (`api/*.ts`), auth helper, and PDF/certificate helpers
- `src/hooks/` — React Query hooks and state helpers
