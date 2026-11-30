# FeatureTrace Tour: `dashboard`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:dashboard` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Customer`, `Expense`, `GarmentPattern`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `SupplierPrice`, `User` |
| Files in chain | 5 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/dashboard/page.tsx`

> page /dashboard

**Data flow:** page /dashboard → no served API call or server function found.

---

**Step 2** — `components/dashboard/customer-retention-chart.tsx`

> API client for GET /api/customers/returning

**Data flow:** browser → GET /api/customers/returning → Customer.

**Related files:**
- `app/api/customers/returning/route.ts`

---

**Step 3** — `components/dashboard/dashboard-client.tsx`

> API client for GET /api/dashboard/enhanced-stats

**Data flow:** browser → GET /api/dashboard/enhanced-stats → AccessoryInventory, Alert, AuditLog and 14 more.

**Related files:**
- `app/api/dashboard/enhanced-stats/route.ts`

---

### 🔌 Router Layer

**Step 4** — `app/api/dashboard/enhanced-stats/route.ts`

> API GET /api/dashboard/enhanced-stats

**Data flow:** components/dashboard/dashboard-client.tsx → GET /api/dashboard/enhanced-stats → AccessoryInventory, Alert, AuditLog and 14 more.

**Related files:**
- `app/api/dashboard/enhanced-stats/sections.ts`
- `app/api/production/_lib/workload.ts`
- `lib/reorder.ts`
- `lib/generate-alerts.ts`
- `lib/settings.ts`
- `components/dashboard/dashboard-client.tsx`

**Tables:** `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Customer`, `Expense`, `GarmentPattern`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `SupplierPrice`, `User`

---

### ⚙️ Service Layer

**Step 5** — `app/api/dashboard/enhanced-stats/sections.ts`

> data access for AccessoryInventory, Alert, ClothInventory and 8 more

**Data flow:** API GET /api/dashboard/enhanced-stats → buildAlerts, buildEfficiencyMetrics, buildFinancialSection and 9 more → AccessoryInventory (reads), Alert (reads), ClothInventory (reads) and 8 more.

**Related files:**
- `app/api/dashboard/enhanced-stats/route.ts`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`, `Customer`, `Expense`, `GarmentPattern`, `Order`, `OrderItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`

---
