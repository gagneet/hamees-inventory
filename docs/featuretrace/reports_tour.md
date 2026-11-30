# FeatureTrace Tour: `reports`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:reports` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `ClothInventory`, `Customer`, `Expense`, `Order`, `OrderHistory`, `OrderItem`, `PaymentInstallment`, `User` |
| Files in chain | 12 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/reports/customers/page.tsx`

> page /reports/customers

**Data flow:** page /reports/customers → GET /api/reports/customers → Customer.

**Related files:**
- `app/api/reports/customers/route.ts`

---

**Step 2** — `app/(dashboard)/reports/expenses/page.tsx`

> page /reports/expenses

**Data flow:** page /reports/expenses → GET /api/reports/expenses → Expense.

**Related files:**
- `app/api/reports/expenses/route.ts`

---

**Step 3** — `app/(dashboard)/reports/financial/page.tsx`

> page /reports/financial

**Data flow:** page /reports/financial → GET /api/reports/financial → ClothInventory, Expense, Order and 1 more.

**Related files:**
- `app/api/reports/financial/route.ts`

---

**Step 4** — `app/(dashboard)/reports/layout.tsx`

> reports section layout and page guard

**Data flow:** /reports/* → requirePagePermission() → DashboardLayout.

**Related files:**
- `lib/page-guard.ts`

---

**Step 5** — `app/(dashboard)/reports/page.tsx`

> page /reports

**Data flow:** page /reports → server getAppSettings → BusinessSettings.

**Related files:**
- `lib/settings.ts`

---

**Step 6** — `app/(dashboard)/reports/production/page.tsx`

> page /reports/production

**Data flow:** page /reports/production → no served API call or server function found.

---

**Step 7** — `components/production/production-report.tsx`

> API client for GET /api/reports/production

**Data flow:** browser → GET /api/reports/production → Order, OrderHistory, OrderItem and 1 more.

**Related files:**
- `app/api/reports/production/route.ts`

---

### 🔌 Router Layer

**Step 8** — `app/api/reports/customers/route.ts`

> API GET /api/reports/customers

**Data flow:** page /reports/customers → GET /api/reports/customers → Customer.

**Related files:**
- `app/(dashboard)/reports/customers/page.tsx`

**Tables:** `Customer`

---

**Step 9** — `app/api/reports/expenses/route.ts`

> API GET /api/reports/expenses

**Data flow:** page /reports/expenses → GET /api/reports/expenses → Expense.

**Related files:**
- `app/(dashboard)/reports/expenses/page.tsx`

**Tables:** `Expense`

---

**Step 10** — `app/api/reports/financial/route.ts`

> API GET /api/reports/financial

**Data flow:** page /reports/financial → GET /api/reports/financial → ClothInventory, Expense, Order and 1 more.

**Related files:**
- `app/(dashboard)/reports/financial/page.tsx`

**Tables:** `ClothInventory`, `Expense`, `Order`, `PaymentInstallment`

---

**Step 11** — `app/api/reports/production/route.ts`

> API GET /api/reports/production

**Data flow:** components/production/production-report.tsx → GET /api/reports/production → Order, OrderHistory, OrderItem and 1 more.

**Related files:**
- `app/api/reports/production/_lib/report.ts`
- `components/production/production-report.tsx`

**Tables:** `Order`, `OrderHistory`, `OrderItem`, `User`

---

### ⚙️ Service Layer

**Step 12** — `app/api/reports/production/_lib/report.ts`

> data access for Order, OrderHistory, OrderItem and 1 more

**Data flow:** API GET /api/reports/production → loadProductionReport → Order (reads), OrderHistory (reads), OrderItem (reads) and 1 more.

**Related files:**
- `app/api/reports/production/route.ts`

**Tables:** `Order`, `OrderHistory`, `OrderItem`, `User`

---
