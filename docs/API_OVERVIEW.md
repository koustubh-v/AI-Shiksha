# API Overview

The NestJS backend exposes interactive OpenAPI documentation at `/api` when running locally (`http://localhost:3000/api`).

## Primary Route Groups

- `/auth` — Registration, login, profile lookup, password reset
- `/users` — Profile updates, avatar deletion, password change, admin user management
- `/courses`, `/sections`, `/modules`, `/lessons` — Catalog and curriculum authoring
- `/enrollments`, `/completions`, `/students` — Learner progress and dashboards
- `/quizzes`, `/assignments`, `/qa`, `/reviews` — Assessments and interaction
- `/cart`, `/coupons`, `/payments`, `/payments/razorpay`, `/transactions` — Commerce and billing
- `/certificates`, `/certificate-templates` — Credential issuance and verification
- `/franchises`, `/admin`, `/reports`, `/analytics` — Multi-tenant and platform administration
- `/pages`, `/footer-settings`, `/system-settings`, `/seo` — CMS and configuration
- `/support`, `/feedback`, `/announcements`, `/leaderboard` — Support and engagement
