# FeatureTrace Tour: `garment-types`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:garment-types` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `GarmentAccessory`, `GarmentPattern`, `OrderItem` |
| Files in chain | 7 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/garment-types/[id]/edit/page.tsx`

> page /garment-types/{id}/edit

**Data flow:** page /garment-types/{id}/edit → GET /api/garment-patterns/{id}, GET /api/inventory/accessories, PATCH /api/garment-patterns/{id} → AccessoryInventory, GarmentAccessory, GarmentPattern.

**Related files:**
- `app/api/garment-patterns/[id]/route.ts`
- `app/api/inventory/accessories/route.ts`

---

**Step 2** — `app/(dashboard)/garment-types/[id]/page.tsx`

> page /garment-types/{id}

**Data flow:** page /garment-types/{id} → DELETE /api/garment-patterns/{id}, GET /api/garment-patterns/{id} → GarmentPattern, OrderItem.

**Related files:**
- `app/api/garment-patterns/[id]/route.ts`

---

**Step 3** — `app/(dashboard)/garment-types/new/page.tsx`

> page /garment-types/new

**Data flow:** page /garment-types/new → GET /api/inventory/accessories, POST /api/garment-patterns → AccessoryInventory, GarmentPattern.

**Related files:**
- `app/api/garment-patterns/route.ts`
- `app/api/inventory/accessories/route.ts`

---

**Step 4** — `app/(dashboard)/garment-types/page.tsx`

> page /garment-types

**Data flow:** page /garment-types → GET /api/garment-patterns → GarmentPattern.

**Related files:**
- `app/api/garment-patterns/route.ts`

---

### 🔌 Router Layer

**Step 5** — `app/api/garment-patterns/[id]/accessories/route.ts`

> API GET /api/garment-patterns/{id}/accessories

**Data flow:** components/orders/order-item-detail-dialog.tsx → GET /api/garment-patterns/{id}/accessories → GarmentAccessory, GarmentPattern.

**Related files:**
- `components/orders/order-item-detail-dialog.tsx`

**Tables:** `GarmentAccessory`, `GarmentPattern`

---

**Step 6** — `app/api/garment-patterns/[id]/route.ts`

> API GET, PATCH, DELETE /api/garment-patterns/{id}

**Data flow:** page /garment-types/{id}, page /garment-types/{id}/edit → GET, PATCH, DELETE /api/garment-patterns/{id} → GarmentAccessory, GarmentPattern, OrderItem.

**Related files:**
- `app/(dashboard)/garment-types/[id]/edit/page.tsx`
- `app/(dashboard)/garment-types/[id]/page.tsx`

**Tables:** `GarmentAccessory`, `GarmentPattern`, `OrderItem`

---

**Step 7** — `app/api/garment-patterns/route.ts`

> API GET, POST /api/garment-patterns

**Data flow:** page /garment-types/new, page /garment-types, page /orders/new → GET, POST /api/garment-patterns → GarmentPattern.

**Related files:**
- `app/(dashboard)/garment-types/new/page.tsx`
- `app/(dashboard)/garment-types/page.tsx`
- `app/(dashboard)/orders/new/page.tsx`

**Tables:** `GarmentPattern`

---
