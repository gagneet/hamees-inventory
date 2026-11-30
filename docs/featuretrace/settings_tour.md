# FeatureTrace Tour: `settings`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:settings` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Expense`, `Order`, `PurchaseOrder` |
| Files in chain | 8 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/admin/settings/page.tsx`

> page /admin/settings

**Data flow:** page /admin/settings → no served API call or server function found.

---

**Step 2** — `components/admin/business-settings-form.tsx`

> API client for PUT /api/settings

**Data flow:** browser → PUT /api/settings → AccessoryInventory, AuditLog, BusinessSettings and 4 more.

**Related files:**
- `app/api/settings/route.ts`

---

**Step 3** — `components/providers/settings-provider.tsx`

> client provider for shop settings (useAppSettings)

**Data flow:** dashboard layout → SettingsProvider(settings) → useAppSettings() in client components.

**Related files:**
- `lib/app-settings.ts`
- `lib/locale.ts`

---

### 🔌 Router Layer

**Step 4** — `app/api/settings/route.ts`

> API GET, PUT /api/settings

**Data flow:** components/admin/business-settings-form.tsx → GET, PUT /api/settings → AccessoryInventory, AuditLog, BusinessSettings and 4 more.

**Related files:**
- `lib/settings.ts`
- `components/admin/business-settings-form.tsx`
- `lib/audit.ts`

**Tables:** `AccessoryInventory`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Expense`, `Order`, `PurchaseOrder`

---

### ⚙️ Service Layer

**Step 5** — `lib/app-settings.ts`

> isomorphic shop-settings types and defaults

**Data flow:** lib/settings.ts (server load) → AppSettings → SettingsProvider / lib/locale.ts.

**Related files:**
- `lib/settings.ts`
- `lib/locale.ts`

---

**Step 6** — `lib/locale.ts`

> currency, locale and time-zone formatting from shop settings

**Data flow:** BusinessSettings (lib/settings.ts) → globalThis shop config → formatCurrency/formatDate in server and client code.

**Related files:**
- `lib/settings.ts`
- `lib/app-settings.ts`

---

**Step 7** — `lib/settings.ts`

> data access for BusinessSettings

**Data flow:** API DELETE /api/purchase-orders/{id}, GET /api/customers, GET /api/dashboard/enhanced-stats and 28 more → getAppSettings → BusinessSettings (reads).

**Related files:**
- `app/api/inventory/reorder/route.ts`
- `app/(dashboard)/inventory/accessories/[id]/page.tsx`
- `app/(dashboard)/inventory/cloth/[id]/page.tsx`
- `app/api/inventory/accessories/[id]/route.ts`
- `app/api/inventory/cloth/[id]/adjust-stock/route.ts`
- `app/api/inventory/cloth/[id]/route.ts`

**Tables:** `BusinessSettings`

---

**Step 8** — `lib/tax.ts`

> configurable sales tax (SPLIT / SINGLE / NONE)

**Data flow:** BusinessSettings tax config → computeTax/recomputeOrderTax → order create and re-price routes.

**Related files:**
- `lib/settings.ts`
- `app/api/orders/route.ts`

---
