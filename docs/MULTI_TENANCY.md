# Multi-Tenancy Overview

AI Shiksha supports multiple branded LMS instances (franchises) from a single deployment.

## Domain Resolution Order

`TenantMiddleware` resolves the tenant domain from:
1. `x-franchise-domain` header
2. `custom-franchise-domain` header
3. `req.hostname`
4. `Host` header (port stripped)

## System Domain Fallback

`localhost`, `127.0.0.1`, any domain listed in `SYSTEM_DOMAINS`, and domains contained in `FRONTEND_URL` are treated as system domains. If no matching franchise row exists for a system domain, `req.tenantId` is set to `null` so Super Admins can operate.

## Franchise Branding

Active franchise records populate `req.tenantBranding` with `id`, `name`, `lms_name`, `logo_url`, and `primary_color`. Modules such as `footer-settings`, `pages`, and `system-settings` resolve Super Admin settings against the master `localhost` franchise when `franchise_id` is `null`.
