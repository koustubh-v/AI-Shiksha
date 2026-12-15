# Deployment Notes

## Reverse Proxy (`Caddyfile`)

AI Shiksha uses Caddy to serve HTTPS across custom franchise domains via on-demand TLS verification backed by `FranchisesService.verifyDomainForCaddy`.

## Environment Variables

### Backend
- `DATABASE_URL` — PostgreSQL connection string
- `JWT_SECRET` — Signing secret for access tokens
- `FRONTEND_URL` — Primary frontend origin (treated as a system domain)
- `SYSTEM_DOMAINS` — Comma-separated list of master domains allowed without a franchise row
- `REDIS_URL` — Redis URL for caching/queues
- `STRIPE_SECRET_KEY` — Stripe secret API key
- `OPENAI_API_KEY` — OpenAI API key for AI course assistance

### Frontend
- `VITE_API_URL` — Base URL for the NestJS backend API

## Build & Start

```bash
# Backend
cd Backend && npm run build && npm run start:prod

# Frontend
cd Frontend && npm run build
```
