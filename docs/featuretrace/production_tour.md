# FeatureTrace Tour: `production`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:production` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AuditLog`, `BusinessSettings`, `Order`, `OrderHistory`, `OrderItem`, `User` |
| Files in chain | 12 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/orders/production/page.tsx`

> page /orders/production

**Data flow:** page /orders/production → queries in this file → OrderItem.

---

**Step 2** — `app/(dashboard)/production/page.tsx`

> page /production

**Data flow:** page /production → no served API call or server function found.

---

**Step 3** — `app/(dashboard)/production/tailors/page.tsx`

> page /production/tailors

**Data flow:** page /production/tailors → server loadProductionOverview → BusinessSettings, OrderHistory, OrderItem and 1 more.

**Related files:**
- `app/api/production/_lib/workload.ts`

---

**Step 4** — `components/orders/assign-tailor-dialog.tsx`

> API client for GET /api/users

**Data flow:** browser → GET /api/users → User.

**Related files:**
- `app/api/users/route.ts`

---

**Step 5** — `components/orders/item-status-control.tsx`

> API client for PATCH /api/orders/{id}/items/{itemId}/status

**Data flow:** browser → PATCH /api/orders/{id}/items/{itemId}/status → Order, OrderHistory, OrderItem.

**Related files:**
- `app/api/orders/[id]/items/[itemId]/status/route.ts`

---

**Step 6** — `components/orders/tailor-kanban.tsx`

> API client for PATCH /api/orders/{id}/items/{itemId}/status

**Data flow:** browser → PATCH /api/orders/{id}/items/{itemId}/status → Order, OrderHistory, OrderItem.

**Related files:**
- `app/api/orders/[id]/items/[itemId]/status/route.ts`

---

**Step 7** — `components/production/assign.ts`

> API client for POST /api/production/assign

**Data flow:** browser → POST /api/production/assign → AuditLog, OrderHistory, OrderItem and 1 more.

**Related files:**
- `app/api/production/assign/route.ts`

---

### 🔌 Router Layer

**Step 8** — `app/api/orders/[id]/items/[itemId]/status/route.ts`

> API PATCH /api/orders/{id}/items/{itemId}/status

**Data flow:** components/orders/item-status-control.tsx, components/orders/order-item-detail-dialog.tsx, components/orders/tailor-kanban.tsx → PATCH /api/orders/{id}/items/{itemId}/status → Order, OrderHistory, OrderItem.

**Related files:**
- `lib/item-status.ts`
- `lib/authz.ts`
- `components/orders/item-status-control.tsx`
- `components/orders/order-item-detail-dialog.tsx`
- `components/orders/tailor-kanban.tsx`
- `lib/order-finance.ts`

**Tables:** `Order`, `OrderHistory`, `OrderItem`

---

**Step 9** — `app/api/production/assign/route.ts`

> API POST /api/production/assign

**Data flow:** components/production/assign.ts → POST /api/production/assign → AuditLog, OrderHistory, OrderItem and 1 more.

**Related files:**
- `components/production/assign.ts`
- `lib/audit.ts`

**Tables:** `AuditLog`, `OrderHistory`, `OrderItem`, `User`

---

**Step 10** — `app/api/production/workload/route.ts`

> API GET /api/production/workload

**Data flow:** no static caller found → GET /api/production/workload → BusinessSettings, OrderHistory, OrderItem and 1 more.

**Related files:**
- `app/api/production/_lib/workload.ts`
- `lib/settings.ts`

**Tables:** `BusinessSettings`, `OrderHistory`, `OrderItem`, `User`

---

### ⚙️ Service Layer

**Step 11** — `app/api/production/_lib/workload.ts`

> data access for OrderHistory, OrderItem, User

**Data flow:** API GET /api/dashboard/enhanced-stats, GET /api/production/workload → completedItemsTodayByTailor, countCompletedItemsToday, itemsReadySince and 2 more → OrderHistory (reads), OrderItem (reads), User (reads).

**Related files:**
- `app/api/dashboard/enhanced-stats/route.ts`
- `app/api/dashboard/enhanced-stats/sections.ts`
- `app/api/production/workload/route.ts`

**Tables:** `OrderHistory`, `OrderItem`, `User`

---

**Step 12** — `lib/item-status.ts`

> data access for Order, OrderHistory

**Data flow:** API PATCH /api/orders/{id}/items/{itemId}/status, PATCH /api/orders/{id}/status, POST /api/orders/{id}/split → syncOrderStatus → Order (reads, writes), OrderHistory (writes).

**Related files:**
- `app/api/orders/[id]/items/[itemId]/status/route.ts`
- `app/api/orders/[id]/split/route.ts`
- `app/api/orders/[id]/status/route.ts`
- `app/(dashboard)/orders/[id]/page.tsx`
- `app/(dashboard)/orders/production/page.tsx`
- `components/orders/item-status-control.tsx`

**Tables:** `Order`, `OrderHistory`

---
