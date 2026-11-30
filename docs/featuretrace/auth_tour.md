# FeatureTrace Tour: `auth`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:auth` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `Customer`, `Order`, `User` |
| Files in chain | 9 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/layout.tsx`

> staff area layout: session gate and shop settings provider

**Data flow:** every app/(dashboard) page → auth() (redirect to /login) → getAppSettings → SettingsProvider.

**Related files:**
- `lib/auth.ts`
- `lib/settings.ts`
- `components/providers/settings-provider.tsx`

---

**Step 2** — `app/login/page.tsx`

> page /login

**Data flow:** page /login → server getAppSettings → BusinessSettings.

**Related files:**
- `lib/settings.ts`

---

### 🔌 Router Layer

**Step 3** — `app/api/auth/[...nextauth]/route.ts`

> API GET, POST /api/auth/{nextauth}

**Data flow:** no static caller found → GET, POST /api/auth/{nextauth} → no store found.

---

### ⚙️ Service Layer

**Step 4** — `lib/api-permissions.ts`

> API route permission helpers (requirePermission and friends)

**Data flow:** app/api route handler → requirePermission()/requireAnyPermission() → auth() → lib/permissions matrix.

**Related files:**
- `lib/auth.ts`

---

**Step 5** — `lib/auth.ts`

> NextAuth v5 config, login and session re-check

**Data flow:** /login form → signIn (credentials) → User; auth() → every page guard and API permission helper.

**Related files:**
- `lib/password.ts`
- `lib/rate-limit.ts`
- `lib/api-permissions.ts`

**Tables:** `User`

---

**Step 6** — `lib/authz.ts`

> data access for Customer, Order

**Data flow:** API DELETE /api/customers/{id}/measurements/{measurementId}, DELETE /api/design-uploads/{id}, DELETE /api/installments/{id} and 39 more → canAccessCustomer, canAccessOrder → Customer (reads), Order (reads).

**Related files:**
- `app/api/orders/[id]/installments/route.ts`
- `app/api/orders/[id]/route.ts`
- `app/api/orders/route.ts`
- `app/api/orders/[id]/items/[itemId]/measurement/route.ts`
- `app/api/orders/[id]/items/[itemId]/route.ts`
- `app/api/orders/[id]/items/[itemId]/status/route.ts`

**Tables:** `Customer`, `Order`

---

**Step 7** — `lib/page-guard.ts`

> server-side page permission guards for app/(dashboard) sections

**Data flow:** section layout.tsx → requirePagePermission() → auth() session role → redirect or render.

**Related files:**
- `lib/auth.ts`

---

**Step 8** — `lib/password.ts`

> bcrypt hashing, rehash-on-login and password fingerprints

**Data flow:** login (lib/auth.ts) and admin user routes → hashPassword/needsRehash/passwordFingerprint → User.password.

**Related files:**
- `lib/auth.ts`
- `app/api/admin/users/route.ts`

---

**Step 9** — `lib/rate-limit.ts`

> in-memory fixed-window rate limiter

**Data flow:** failed logins (lib/auth.ts) and public enquiry/track-request routes → rateLimit()/isRateLimited() → per-process memory.

**Related files:**
- `lib/auth.ts`

---
