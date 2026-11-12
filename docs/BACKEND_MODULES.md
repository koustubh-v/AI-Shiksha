# Backend Modules Reference

Summary of NestJS feature modules located under `Backend/src/modules/`.

| Module | Responsibility |
| --- | --- |
| `admin` | Super Admin platform metrics, growth analytics, pending actions, AI settings |
| `ai` | Lesson indexing, embeddings, and AI assistant conversations |
| `analytics` | Google Analytics OAuth integration and property linking |
| `announcements` | Admin broadcast announcements and student notifications |
| `assignments` | Assignment creation, submissions, and manual grading |
| `auth` | Login, registration, JWT issuance, franchise domain enforcement, password reset |
| `cart` | Shopping cart item management and duplicate enrollment guards |
| `categories` | Course category taxonomy CRUD |
| `certificate-templates` | Franchise-scoped certificate design templates |
| `certificates` | Certificate lookup, validation, and PDF generation |
| `completions` | Lesson/section completion tracking and certificate issuance |
| `coupons` | Single-course and batch coupon creation and discount validation |
| `courses` | Course authoring, publishing, approval workflow, and catalog queries |
| `enrollments` | Enrollment lifecycle, admin enrollment, terms acceptance |
| `feedback` | Student feedback capture and admin status management |
| `footer-settings` | Franchise-scoped footer branding, menus, and social links |
| `franchises` | Tenant onboarding, branding resolution, Caddy domain verification |
| `instructors` | Instructor profiles, verification toggles, dashboard statistics |
| `invoices` | Puppeteer/EJS invoice PDF rendering and email dispatch |
| `leaderboard` | Student ranking and leaderboard aggregation |
| `lessons` | Legacy lesson CRUD for backward compatibility |
| `mail` | Transactional email templates and Nodemailer dispatch |
| `modules` | Legacy module grouping CRUD |
| `pages` | CMS pages (About, Privacy, Terms, custom slugs) per franchise |
| `payments` | Stripe checkout sessions and webhook processing |
| `qa` | Lesson Q&A threads and instructor/student replies |
| `quizzes` | Quiz authoring, question bank management, auto-grading, submissions |
| `razorpay` | Razorpay order creation, signature verification, transaction history |
| `reports` | Student, course, assessment, and revenue reporting |
| `reviews` | Course ratings, aggregate scores, and student reviews |
| `sections` | Modern curriculum sections, items, and lecture content |
| `seo` | Bot-friendly HTML rendering and XML sitemap generation |
| `students` | Student dashboard metrics, milestones, weekly goals |
| `support` | Support ticket creation, replies, and closure workflow |
| `system-settings` | Terms and conditions, franchise server setup configuration |
| `tags` | Course tagging taxonomy CRUD |
| `transactions` | Payment transaction lookup and invoice triggers |
| `upload` | Media upload handling and compressed video callbacks |
| `users` | Profile updates, password changes, bulk import, RBAC user management |
