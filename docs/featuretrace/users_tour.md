# FeatureTrace Tour: `users`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:users` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AuditLog`, `User` |
| Files in chain | 5 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `components/admin/users-manager.tsx`

> API client for GET /api/admin/users, PATCH /api/admin/users/{id}, POST /api/admin/users

**Data flow:** browser → GET /api/admin/users, PATCH /api/admin/users/{id}, POST /api/admin/users → AuditLog, User.

**Related files:**
- `app/api/admin/users/[id]/route.ts`
- `app/api/admin/users/route.ts`

---

### 🔌 Router Layer

**Step 2** — `app/api/admin/users/[id]/route.ts`

> API GET, PATCH /api/admin/users/{id}

**Data flow:** components/admin/users-manager.tsx → GET, PATCH /api/admin/users/{id} → AuditLog, User.

**Related files:**
- `components/admin/users-manager.tsx`
- `lib/audit.ts`
- `lib/user-admin.ts`

**Tables:** `AuditLog`, `User`

---

**Step 3** — `app/api/admin/users/route.ts`

> API GET, POST /api/admin/users

**Data flow:** components/admin/users-manager.tsx → GET, POST /api/admin/users → AuditLog, User.

**Related files:**
- `components/admin/users-manager.tsx`
- `lib/audit.ts`

**Tables:** `AuditLog`, `User`

---

**Step 4** — `app/api/users/route.ts`

> API GET /api/users

**Data flow:** components/orders/assign-tailor-dialog.tsx → GET /api/users → User.

**Related files:**
- `components/orders/assign-tailor-dialog.tsx`

**Tables:** `User`

---

### ⚙️ Service Layer

**Step 5** — `lib/user-admin.ts`

> data access for User

**Data flow:** API PATCH /api/admin/users/{id} → checkUserChange → User (reads).

**Related files:**
- `app/api/admin/users/[id]/route.ts`

**Tables:** `User`

---
