# FeatureTrace Tour: `inventory`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:inventory` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `AccessoryStockMovement`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Order`, `POItem`, `PurchaseOrder`, `StockMovement`, `SupplierPrice`, `User` |
| Files in chain | 24 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/inventory/accessories/[id]/page.tsx`

> page /inventory/accessories/{id}

**Data flow:** page /inventory/accessories/{id} → server getAppSettings, server onOrderFor, queries in this file → AccessoryInventory, BusinessSettings, POItem.

**Related files:**
- `lib/purchase-order-items.ts`
- `lib/settings.ts`

---

**Step 2** — `app/(dashboard)/inventory/cloth/[id]/page.tsx`

> page /inventory/cloth/{id}

**Data flow:** page /inventory/cloth/{id} → server getAppSettings, server onOrderFor, queries in this file → BusinessSettings, ClothInventory, POItem.

**Related files:**
- `lib/purchase-order-items.ts`
- `lib/settings.ts`

---

**Step 3** — `app/(dashboard)/inventory/page.tsx`

> page /inventory

**Data flow:** page /inventory → no served API call or server function found.

---

**Step 4** — `components/InventoryPageClient.tsx`

> API client for GET /api/inventory/accessories, GET /api/inventory/barcode, GET /api/inventory/cloth and 2 more

**Data flow:** browser → GET /api/inventory/accessories, GET /api/inventory/barcode, GET /api/inventory/cloth and 2 more → AccessoryInventory, ClothInventory, StockMovement and 1 more.

**Related files:**
- `app/api/inventory/accessories/route.ts`
- `app/api/inventory/cloth/route.ts`
- `app/api/inventory/barcode/route.ts`

---

**Step 5** — `components/dashboard/inventory-stock-dialog.tsx`

> API client for GET /api/inventory/low-stock

**Data flow:** browser → GET /api/inventory/low-stock → AccessoryInventory, ClothInventory.

**Related files:**
- `app/api/inventory/low-stock/route.ts`

---

**Step 6** — `components/dashboard/inventory-summary.tsx`

> API client for GET /api/inventory/low-stock

**Data flow:** browser → GET /api/inventory/low-stock → AccessoryInventory, ClothInventory.

**Related files:**
- `app/api/inventory/low-stock/route.ts`

---

**Step 7** — `components/inventory/accessory-edit-form.tsx`

> API client for GET /api/inventory/accessories/{id}, PATCH /api/inventory/accessories/{id}

**Data flow:** browser → GET /api/inventory/accessories/{id}, PATCH /api/inventory/accessories/{id} → AccessoryInventory, AccessoryStockMovement, Alert and 4 more.

**Related files:**
- `app/api/inventory/accessories/[id]/route.ts`

---

**Step 8** — `components/inventory/cloth-edit-form.tsx`

> API client for GET /api/inventory/cloth/{id}, PATCH /api/inventory/cloth/{id}

**Data flow:** browser → GET /api/inventory/cloth/{id}, PATCH /api/inventory/cloth/{id} → Alert, AuditLog, BusinessSettings and 4 more.

**Related files:**
- `app/api/inventory/cloth/[id]/route.ts`

---

**Step 9** — `components/inventory/stock-movement-history.tsx`

> API client for GET /api/inventory/cloth/{id}/history

**Data flow:** browser → GET /api/inventory/cloth/{id}/history → ClothInventory, Order, StockMovement.

**Related files:**
- `app/api/inventory/cloth/[id]/history/route.ts`

---

**Step 10** — `components/purchase-orders/reorder-suggestions.tsx`

> API client for GET /api/inventory/reorder, POST /api/inventory/reorder/run

**Data flow:** browser → GET /api/inventory/reorder, POST /api/inventory/reorder/run → AccessoryInventory, Alert, AuditLog and 5 more.

**Related files:**
- `app/api/inventory/reorder/route.ts`
- `app/api/inventory/reorder/run/route.ts`

---

### 🔌 Router Layer

**Step 11** — `app/api/barcode/generate/route.ts`

> API GET, POST /api/barcode/generate

**Data flow:** no static caller found → GET, POST /api/barcode/generate → no store found.

---

**Step 12** — `app/api/barcode/label/route.ts`

> API POST /api/barcode/label

**Data flow:** no static caller found → POST /api/barcode/label → AccessoryInventory, BusinessSettings, ClothInventory.

**Related files:**
- `lib/settings.ts`

**Tables:** `AccessoryInventory`, `BusinessSettings`, `ClothInventory`

---

**Step 13** — `app/api/inventory/accessories/[id]/route.ts`

> API GET, PATCH, DELETE /api/inventory/accessories/{id}

**Data flow:** components/inventory/accessory-edit-form.tsx → GET, PATCH, DELETE /api/inventory/accessories/{id} → AccessoryInventory, AccessoryStockMovement, Alert and 4 more.

**Related files:**
- `lib/purchase-order-items.ts`
- `lib/reorder.ts`
- `lib/stock.ts`
- `components/inventory/accessory-edit-form.tsx`
- `lib/audit.ts`
- `lib/settings.ts`

**Tables:** `AccessoryInventory`, `AccessoryStockMovement`, `Alert`, `AuditLog`, `BusinessSettings`, `POItem`, `PurchaseOrder`

---

**Step 14** — `app/api/inventory/accessories/route.ts`

> API GET, POST /api/inventory/accessories

**Data flow:** components/InventoryPageClient.tsx, page /garment-types/{id}/edit, page /garment-types/new and 2 more → GET, POST /api/inventory/accessories → AccessoryInventory.

**Related files:**
- `components/InventoryPageClient.tsx`
- `app/(dashboard)/garment-types/[id]/edit/page.tsx`

**Tables:** `AccessoryInventory`

---

**Step 15** — `app/api/inventory/barcode/route.ts`

> API GET /api/inventory/barcode

**Data flow:** components/InventoryPageClient.tsx → GET /api/inventory/barcode → AccessoryInventory, ClothInventory.

**Related files:**
- `components/InventoryPageClient.tsx`

**Tables:** `AccessoryInventory`, `ClothInventory`

---

**Step 16** — `app/api/inventory/cloth/[id]/adjust-stock/route.ts`

> API POST /api/inventory/cloth/{id}/adjust-stock

**Data flow:** no static caller found → POST /api/inventory/cloth/{id}/adjust-stock → Alert, AuditLog, BusinessSettings and 4 more.

**Related files:**
- `lib/stock.ts`
- `lib/reorder.ts`
- `lib/audit.ts`
- `lib/settings.ts`

**Tables:** `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `POItem`, `PurchaseOrder`, `StockMovement`

---

**Step 17** — `app/api/inventory/cloth/[id]/history/route.ts`

> API GET /api/inventory/cloth/{id}/history

**Data flow:** components/inventory/stock-movement-history.tsx → GET /api/inventory/cloth/{id}/history → ClothInventory, Order, StockMovement.

**Related files:**
- `components/inventory/stock-movement-history.tsx`
- `lib/authz.ts`

**Tables:** `ClothInventory`, `Order`, `StockMovement`

---

**Step 18** — `app/api/inventory/cloth/[id]/route.ts`

> API GET, PATCH, DELETE /api/inventory/cloth/{id}

**Data flow:** components/inventory/cloth-edit-form.tsx → GET, PATCH, DELETE /api/inventory/cloth/{id} → Alert, AuditLog, BusinessSettings and 4 more.

**Related files:**
- `lib/purchase-order-items.ts`
- `lib/stock.ts`
- `lib/reorder.ts`
- `components/inventory/cloth-edit-form.tsx`
- `lib/audit.ts`
- `lib/settings.ts`

**Tables:** `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `POItem`, `PurchaseOrder`, `StockMovement`

---

**Step 19** — `app/api/inventory/cloth/route.ts`

> API GET, POST /api/inventory/cloth

**Data flow:** page /orders, page /orders/new, page /purchase-orders/{id} and 2 more → GET, POST /api/inventory/cloth → ClothInventory, StockMovement, User.

**Related files:**
- `components/InventoryPageClient.tsx`
- `components/orders/order-item-edit.tsx`
- `lib/stock.ts`

**Tables:** `ClothInventory`, `StockMovement`, `User`

---

**Step 20** — `app/api/inventory/low-stock/route.ts`

> API GET /api/inventory/low-stock

**Data flow:** components/dashboard/inventory-stock-dialog.tsx, components/dashboard/inventory-summary.tsx → GET /api/inventory/low-stock → AccessoryInventory, ClothInventory.

**Related files:**
- `components/dashboard/inventory-stock-dialog.tsx`
- `components/dashboard/inventory-summary.tsx`

**Tables:** `AccessoryInventory`, `ClothInventory`

---

**Step 21** — `app/api/inventory/reorder/route.ts`

> API GET /api/inventory/reorder

**Data flow:** components/purchase-orders/po-line-editor.tsx, components/purchase-orders/reorder-suggestions.tsx → GET /api/inventory/reorder → AccessoryInventory, BusinessSettings, ClothInventory and 2 more.

**Related files:**
- `lib/reorder.ts`
- `lib/purchase-order-items.ts`
- `lib/settings.ts`
- `components/purchase-orders/po-line-editor.tsx`
- `components/purchase-orders/reorder-suggestions.tsx`

**Tables:** `AccessoryInventory`, `BusinessSettings`, `ClothInventory`, `POItem`, `SupplierPrice`

---

**Step 22** — `app/api/inventory/reorder/run/route.ts`

> API POST /api/inventory/reorder/run

**Data flow:** components/purchase-orders/reorder-suggestions.tsx → POST /api/inventory/reorder/run → AccessoryInventory, Alert, AuditLog and 5 more.

**Related files:**
- `lib/reorder.ts`
- `lib/settings.ts`
- `components/purchase-orders/reorder-suggestions.tsx`
- `lib/audit.ts`
- `lib/purchase-order-items.ts`

**Tables:** `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `POItem`, `PurchaseOrder`, `SupplierPrice`

---

### ⚙️ Service Layer

**Step 23** — `lib/reorder.ts`

> data access for AccessoryInventory, Alert, ClothInventory and 3 more

**Data flow:** API DELETE /api/purchase-orders/{id}, GET /api/dashboard/enhanced-stats, GET /api/inventory/reorder and 8 more → loadReorderInput, runReorderCheck.anonymous@473:4 → AccessoryInventory (reads), Alert (reads, writes), ClothInventory (reads) and 3 more.

**Related files:**
- `app/api/inventory/accessories/[id]/route.ts`
- `app/api/inventory/cloth/[id]/adjust-stock/route.ts`
- `app/api/inventory/cloth/[id]/route.ts`
- `app/api/inventory/reorder/route.ts`
- `app/api/inventory/reorder/run/route.ts`
- `app/(dashboard)/inventory/accessories/[id]/page.tsx`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`, `POItem`, `PurchaseOrder`, `SupplierPrice`

---

**Step 24** — `lib/stock.ts`

> data access for AccessoryInventory, ClothInventory

**Data flow:** API PATCH /api/inventory/accessories/{id}, PATCH /api/inventory/cloth/{id}, PATCH /api/orders/{id}/items/{itemId} and 8 more → addAccessoryStock, changeClothStock, consumeAccessoryStock and 6 more → AccessoryInventory (reads, writes), ClothInventory (writes).

**Related files:**
- `app/api/inventory/accessories/[id]/route.ts`
- `app/api/inventory/cloth/[id]/adjust-stock/route.ts`
- `app/api/inventory/cloth/[id]/route.ts`
- `app/api/inventory/cloth/route.ts`

**Tables:** `AccessoryInventory`, `ClothInventory`

---
