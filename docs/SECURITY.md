# Security & Access Control

## Authentication

- JWT access tokens are issued by `AuthService.login`.
- Non-`SUPER_ADMIN` users belonging to a franchise must authenticate through their franchise domain; attempting to sign in from the system domain throws `UnauthorizedException`.
- Public catalog endpoints use `OptionalJwtAuthGuard` to populate `req.user` when available without rejecting anonymous requests.

## Role-Based Access Control (RBAC)

- Endpoints annotate allowed roles via `@Roles(...roles)` (`ROLES_KEY` metadata).
- `RolesGuard` checks `user?.role` against required roles and safely denies access when `req.user` is missing.
- `Role.SUPER_ADMIN` bypasses scoped role checks to manage platform-wide resources.

## Multi-Tenant Isolation

- `TenantMiddleware` resolves the active franchise from `x-franchise-domain`, `custom-franchise-domain`, or the request hostname.
- Unknown non-system domains are rejected with `UnauthorizedException`.
- Services scope queries by `franchise_id` unless executed in a Super Admin context.
