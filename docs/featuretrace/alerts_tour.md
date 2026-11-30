# FeatureTrace Tour: `alerts`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:alerts` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Order`, `POItem`, `PurchaseOrder`, `SupplierPrice` |
| Files in chain | 11 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/alerts/[id]/page.tsx`

> page /alerts/{id}

**Data flow:** page /alerts/{id} → GET /api/alerts/{id}, POST /api/alerts/{id}/dismiss → AccessoryInventory, Alert, ClothInventory.

**Related files:**
- `app/api/alerts/[id]/dismiss/route.ts`
- `app/api/alerts/[id]/route.ts`

---

**Step 2** — `app/(dashboard)/alerts/page.tsx`

> page /alerts

**Data flow:** page /alerts → queries in this file → Alert.

---

**Step 3** — `components/alerts/alert-card.tsx`

> API client for PATCH /api/alerts/{id}/read, POST /api/alerts/{id}/dismiss

**Data flow:** browser → PATCH /api/alerts/{id}/read, POST /api/alerts/{id}/dismiss → Alert.

**Related files:**
- `app/api/alerts/[id]/read/route.ts`
- `app/api/alerts/[id]/dismiss/route.ts`

---

**Step 4** — `components/alerts/mark-all-read-button.tsx`

> API client for POST /api/alerts/mark-all-read

**Data flow:** browser → POST /api/alerts/mark-all-read → Alert.

**Related files:**
- `app/api/alerts/mark-all-read/route.ts`

---

### 🔌 Router Layer

**Step 5** — `app/api/alerts/[id]/dismiss/route.ts`

> API POST /api/alerts/{id}/dismiss

**Data flow:** page /alerts/{id}, components/alerts/alert-card.tsx → POST /api/alerts/{id}/dismiss → Alert.

**Related files:**
- `app/(dashboard)/alerts/[id]/page.tsx`
- `components/alerts/alert-card.tsx`

**Tables:** `Alert`

---

**Step 6** — `app/api/alerts/[id]/read/route.ts`

> API PATCH /api/alerts/{id}/read

**Data flow:** components/alerts/alert-card.tsx → PATCH /api/alerts/{id}/read → Alert.

**Related files:**
- `components/alerts/alert-card.tsx`

**Tables:** `Alert`

---

**Step 7** — `app/api/alerts/[id]/route.ts`

> API GET /api/alerts/{id}

**Data flow:** page /alerts/{id} → GET /api/alerts/{id} → AccessoryInventory, Alert, ClothInventory.

**Related files:**
- `app/(dashboard)/alerts/[id]/page.tsx`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`

---

**Step 8** — `app/api/alerts/generate/route.ts`

> API POST /api/alerts/generate

**Data flow:** no static caller found → POST /api/alerts/generate → AccessoryInventory, Alert, AuditLog and 6 more.

**Related files:**
- `lib/reorder.ts`
- `lib/generate-alerts.ts`
- `lib/settings.ts`
- `lib/audit.ts`
- `lib/purchase-order-items.ts`

**Tables:** `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Order`, `POItem`, `PurchaseOrder`, `SupplierPrice`

---

**Step 9** — `app/api/alerts/mark-all-read/route.ts`

> API POST /api/alerts/mark-all-read

**Data flow:** components/alerts/mark-all-read-button.tsx → POST /api/alerts/mark-all-read → Alert.

**Related files:**
- `components/alerts/mark-all-read-button.tsx`

**Tables:** `Alert`

---

**Step 10** — `app/api/alerts/route.ts`

> API GET, PATCH /api/alerts

**Data flow:** no static caller found → GET, PATCH /api/alerts → Alert.

**Tables:** `Alert`

---

### ⚙️ Service Layer

**Step 11** — `lib/generate-alerts.ts`

> data access for AccessoryInventory, Alert, ClothInventory and 1 more

**Data flow:** API GET /api/dashboard/enhanced-stats, POST /api/alerts/generate → cleanupOldAlerts, generateStockAlerts → AccessoryInventory (reads), Alert (reads, writes), ClothInventory (reads) and 1 more.

**Related files:**
- `app/api/alerts/generate/route.ts`
- `app/api/dashboard/enhanced-stats/route.ts`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`, `Order`

---
