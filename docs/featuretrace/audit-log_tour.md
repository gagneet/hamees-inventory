# FeatureTrace Tour: `audit-log`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:audit-log` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AuditLog` |
| Files in chain | 1 |

---

## Step-by-Step Walkthrough

### ⚙️ Service Layer

**Step 1** — `lib/audit.ts`

> data access for AuditLog

**Data flow:** API DELETE /api/purchase-orders/{id}, GET /api/dashboard/enhanced-stats, PATCH /api/admin/users/{id} and 11 more → audit → AuditLog (writes).

**Related files:**
- `app/api/inventory/accessories/[id]/route.ts`
- `app/api/inventory/cloth/[id]/adjust-stock/route.ts`
- `app/api/inventory/cloth/[id]/route.ts`
- `app/api/inventory/reorder/run/route.ts`
- `lib/reorder.ts`
- `app/api/admin/users/[id]/route.ts`

**Tables:** `AuditLog`

---
