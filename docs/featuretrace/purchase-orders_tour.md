# FeatureTrace Tour: `purchase-orders`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:purchase-orders` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `AccessoryStockMovement`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `POItem`, `PurchaseOrder`, `StockMovement`, `Supplier` |
| Files in chain | 12 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/purchase-orders/[id]/page.tsx`

> page /purchase-orders/{id}

**Data flow:** page /purchase-orders/{id} → DELETE /api/purchase-orders/{id}, GET /api/inventory/accessories, GET /api/inventory/cloth and 4 more → AccessoryInventory, AccessoryStockMovement, Alert and 6 more.

**Related files:**
- `app/api/purchase-orders/[id]/route.ts`
- `app/api/purchase-orders/[id]/payment/route.ts`
- `app/api/purchase-orders/[id]/receive/route.ts`
- `app/api/inventory/accessories/route.ts`
- `app/api/inventory/cloth/route.ts`

---

**Step 2** — `app/(dashboard)/purchase-orders/new/page.tsx`

> page /purchase-orders/new

**Data flow:** page /purchase-orders/new → GET /api/suppliers, POST /api/purchase-orders → AccessoryInventory, Alert, AuditLog and 5 more.

**Related files:**
- `app/api/purchase-orders/route.ts`
- `app/api/suppliers/route.ts`

---

**Step 3** — `app/(dashboard)/purchase-orders/page.tsx`

> page /purchase-orders

**Data flow:** page /purchase-orders → no served API call or server function found.

---

**Step 4** — `components/dashboard/create-po-dialog.tsx`

> API client for GET /api/suppliers, POST /api/purchase-orders

**Data flow:** browser → GET /api/suppliers, POST /api/purchase-orders → AccessoryInventory, Alert, AuditLog and 5 more.

**Related files:**
- `app/api/purchase-orders/route.ts`
- `app/api/suppliers/route.ts`

---

**Step 5** — `components/dashboard/pending-pos-dialog.tsx`

> API client for GET /api/purchase-orders

**Data flow:** browser → GET /api/purchase-orders → PurchaseOrder.

**Related files:**
- `app/api/purchase-orders/route.ts`

---

**Step 6** — `components/purchase-orders/po-line-editor.tsx`

> API client for GET /api/inventory/reorder

**Data flow:** browser → GET /api/inventory/reorder → AccessoryInventory, BusinessSettings, ClothInventory and 2 more.

**Related files:**
- `app/api/inventory/reorder/route.ts`

---

### 🔌 Router Layer

**Step 7** — `app/api/purchase-orders/[id]/payment/route.ts`

> API POST /api/purchase-orders/{id}/payment

**Data flow:** page /purchase-orders/{id} → POST /api/purchase-orders/{id}/payment → BusinessSettings, PurchaseOrder.

**Related files:**
- `lib/settings.ts`
- `app/(dashboard)/purchase-orders/[id]/page.tsx`
- `lib/order-finance.ts`

**Tables:** `BusinessSettings`, `PurchaseOrder`

---

**Step 8** — `app/api/purchase-orders/[id]/receive/route.ts`

> API POST /api/purchase-orders/{id}/receive

**Data flow:** page /purchase-orders/{id} → POST /api/purchase-orders/{id}/receive → AccessoryInventory, AccessoryStockMovement, ClothInventory and 3 more.

**Related files:**
- `lib/stock.ts`
- `app/(dashboard)/purchase-orders/[id]/page.tsx`
- `lib/order-finance.ts`

**Tables:** `AccessoryInventory`, `AccessoryStockMovement`, `ClothInventory`, `POItem`, `PurchaseOrder`, `StockMovement`

---

**Step 9** — `app/api/purchase-orders/[id]/route.ts`

> API GET, PATCH, DELETE /api/purchase-orders/{id}

**Data flow:** page /purchase-orders/{id} → GET, PATCH, DELETE /api/purchase-orders/{id} → Alert, AuditLog, BusinessSettings and 2 more.

**Related files:**
- `app/(dashboard)/purchase-orders/[id]/page.tsx`
- `lib/reorder.ts`
- `lib/settings.ts`
- `lib/audit.ts`

**Tables:** `Alert`, `AuditLog`, `BusinessSettings`, `POItem`, `PurchaseOrder`

---

**Step 10** — `app/api/purchase-orders/route.ts`

> API GET, POST /api/purchase-orders

**Data flow:** components/dashboard/pending-pos-dialog.tsx, page /purchase-orders/new, components/dashboard/create-po-dialog.tsx → GET, POST /api/purchase-orders → AccessoryInventory, Alert, AuditLog and 5 more.

**Related files:**
- `lib/purchase-order-items.ts`
- `lib/reorder.ts`
- `app/(dashboard)/purchase-orders/new/page.tsx`
- `components/dashboard/create-po-dialog.tsx`
- `components/dashboard/pending-pos-dialog.tsx`
- `lib/audit.ts`

**Tables:** `AccessoryInventory`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `POItem`, `PurchaseOrder`, `Supplier`

---

**Step 11** — `app/api/suppliers/route.ts`

> API GET /api/suppliers

**Data flow:** page /purchase-orders/new, components/dashboard/create-po-dialog.tsx → GET /api/suppliers → Supplier.

**Related files:**
- `components/dashboard/create-po-dialog.tsx`
- `app/(dashboard)/purchase-orders/new/page.tsx`

**Tables:** `Supplier`

---

### ⚙️ Service Layer

**Step 12** — `lib/purchase-order-items.ts`

> data access for POItem, PurchaseOrder

**Data flow:** API GET /api/dashboard/enhanced-stats, GET /api/inventory/accessories/{id}, GET /api/inventory/cloth/{id} and 4 more → nextPoNumber, onOrderFor → POItem (reads), PurchaseOrder (reads).

**Related files:**
- `app/api/inventory/accessories/[id]/route.ts`
- `app/api/inventory/cloth/[id]/route.ts`
- `app/(dashboard)/inventory/accessories/[id]/page.tsx`
- `app/(dashboard)/inventory/cloth/[id]/page.tsx`
- `app/api/inventory/reorder/route.ts`
- `app/api/inventory/reorder/run/route.ts`

**Tables:** `POItem`, `PurchaseOrder`

---
