# FeatureTrace Tour: `orders`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:orders` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `AccessoryStockMovement`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Customer`, `CustomerEnquiry`, `DesignUpload`, `GarmentPattern`, `Measurement`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `User` |
| Files in chain | 17 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/orders/[id]/page.tsx`

> page /orders/{id}

**Data flow:** page /orders/{id} → server getAppSettings, queries in this file → BusinessSettings, Order.

**Related files:**
- `lib/settings.ts`

---

**Step 2** — `app/(dashboard)/orders/new/page.tsx`

> page /orders/new

**Data flow:** page /orders/new → GET /api/customers, GET /api/garment-patterns, GET /api/inventory/accessories and 2 more → AccessoryInventory, AccessoryStockMovement, Alert and 12 more.

**Related files:**
- `app/api/orders/route.ts`
- `app/api/customers/route.ts`
- `app/api/garment-patterns/route.ts`
- `app/api/inventory/accessories/route.ts`
- `app/api/inventory/cloth/route.ts`

---

**Step 3** — `app/(dashboard)/orders/page.tsx`

> page /orders

**Data flow:** page /orders → GET /api/inventory/cloth, GET /api/orders → ClothInventory, Order.

**Related files:**
- `app/api/orders/route.ts`
- `app/api/inventory/cloth/route.ts`

---

**Step 4** — `components/orders/order-actions.tsx`

> API client for PATCH /api/orders/{id}, PATCH /api/orders/{id}/status

**Data flow:** browser → PATCH /api/orders/{id}, PATCH /api/orders/{id}/status → AccessoryInventory, AccessoryStockMovement, BusinessSettings and 6 more.

**Related files:**
- `app/api/orders/[id]/route.ts`
- `app/api/orders/[id]/status/route.ts`

---

**Step 5** — `components/orders/order-item-detail-dialog.tsx`

> API client for DELETE /api/design-uploads/{id}, GET /api/design-uploads, GET /api/design-uploads/{id} and 5 more

**Data flow:** browser → DELETE /api/design-uploads/{id}, GET /api/design-uploads, GET /api/design-uploads/{id} and 5 more → DesignUpload, GarmentAccessory, GarmentPattern and 3 more.

**Related files:**
- `app/api/design-uploads/[id]/route.ts`
- `app/api/design-uploads/route.ts`
- `app/api/garment-patterns/[id]/accessories/route.ts`
- `app/api/orders/[id]/items/[itemId]/status/route.ts`
- `app/api/orders/[id]/tailor-notes/route.ts`
- `app/api/orders/route.ts`

---

**Step 6** — `components/orders/order-item-edit.tsx`

> API client for GET /api/inventory/cloth, PATCH /api/orders/{id}/items/{itemId}

**Data flow:** browser → GET /api/inventory/cloth, PATCH /api/orders/{id}/items/{itemId} → Alert, AuditLog, BusinessSettings and 9 more.

**Related files:**
- `app/api/inventory/cloth/route.ts`
- `app/api/orders/[id]/items/[itemId]/route.ts`

---

**Step 7** — `components/orders/split-order-dialog.tsx`

> API client for POST /api/orders/{id}/split

**Data flow:** browser → POST /api/orders/{id}/split → AccessoryStockMovement, BusinessSettings, Order and 3 more.

**Related files:**
- `app/api/orders/[id]/split/route.ts`

---

### 🔌 Router Layer

**Step 8** — `app/api/design-uploads/[id]/route.ts`

> API GET, DELETE /api/design-uploads/{id}

**Data flow:** components/orders/order-item-detail-dialog.tsx → GET, DELETE /api/design-uploads/{id} → DesignUpload.

**Related files:**
- `components/orders/order-item-detail-dialog.tsx`
- `lib/authz.ts`

**Tables:** `DesignUpload`

---

**Step 9** — `app/api/design-uploads/route.ts`

> API GET, POST /api/design-uploads

**Data flow:** components/orders/order-item-detail-dialog.tsx → GET, POST /api/design-uploads → DesignUpload, OrderItem.

**Related files:**
- `components/orders/order-item-detail-dialog.tsx`
- `lib/authz.ts`

**Tables:** `DesignUpload`, `OrderItem`

---

**Step 10** — `app/api/excel/submit-order/route.ts`

> API GET, POST /api/excel/submit-order

**Data flow:** no static caller found → GET, POST /api/excel/submit-order → BusinessSettings, ClothInventory, Customer and 5 more.

**Related files:**
- `lib/stock.ts`
- `lib/phone-lookup.ts`
- `lib/settings.ts`

**Tables:** `BusinessSettings`, `ClothInventory`, `Customer`, `GarmentPattern`, `Measurement`, `Order`, `StockMovement`, `User`

---

**Step 11** — `app/api/orders/[id]/items/[itemId]/route.ts`

> API PATCH /api/orders/{id}/items/{itemId}

**Data flow:** components/orders/order-item-edit.tsx → PATCH /api/orders/{id}/items/{itemId} → Alert, AuditLog, BusinessSettings and 9 more.

**Related files:**
- `lib/stock.ts`
- `lib/authz.ts`
- `lib/order-finance.ts`
- `lib/reorder.ts`
- `lib/settings.ts`
- `components/orders/order-item-edit.tsx`

**Tables:** `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `User`

---

**Step 12** — `app/api/orders/[id]/route.ts`

> API GET, PATCH /api/orders/{id}

**Data flow:** components/orders/customer-selector.tsx, components/orders/order-actions.tsx → GET, PATCH /api/orders/{id} → BusinessSettings, Order, OrderHistory and 1 more.

**Related files:**
- `lib/authz.ts`
- `lib/order-finance.ts`
- `components/orders/order-actions.tsx`
- `lib/settings.ts`
- `components/orders/customer-selector.tsx`

**Tables:** `BusinessSettings`, `Order`, `OrderHistory`, `PaymentInstallment`

---

**Step 13** — `app/api/orders/[id]/split/route.ts`

> API POST /api/orders/{id}/split

**Data flow:** components/orders/split-order-dialog.tsx → POST /api/orders/{id}/split → AccessoryStockMovement, BusinessSettings, Order and 3 more.

**Related files:**
- `lib/authz.ts`
- `lib/item-status.ts`
- `lib/settings.ts`
- `components/orders/split-order-dialog.tsx`
- `lib/order-finance.ts`

**Tables:** `AccessoryStockMovement`, `BusinessSettings`, `Order`, `OrderHistory`, `OrderItem`, `PaymentInstallment`

---

**Step 14** — `app/api/orders/[id]/status/route.ts`

> API PATCH /api/orders/{id}/status

**Data flow:** components/orders/order-actions.tsx → PATCH /api/orders/{id}/status → AccessoryInventory, AccessoryStockMovement, ClothInventory and 4 more.

**Related files:**
- `lib/stock.ts`
- `lib/authz.ts`
- `lib/item-status.ts`
- `components/orders/order-actions.tsx`

**Tables:** `AccessoryInventory`, `AccessoryStockMovement`, `ClothInventory`, `Order`, `OrderHistory`, `OrderItem`, `StockMovement`

---

**Step 15** — `app/api/orders/[id]/tailor-notes/route.ts`

> API POST /api/orders/{id}/tailor-notes

**Data flow:** components/orders/order-item-detail-dialog.tsx → POST /api/orders/{id}/tailor-notes → Order, OrderHistory.

**Related files:**
- `lib/authz.ts`
- `components/orders/order-item-detail-dialog.tsx`

**Tables:** `Order`, `OrderHistory`

---

**Step 16** — `app/api/orders/route.ts`

> API GET, POST /api/orders

**Data flow:** page /orders, components/command-palette.tsx, components/orders/order-item-detail-dialog.tsx and 1 more → GET, POST /api/orders → AccessoryInventory, AccessoryStockMovement, Alert and 12 more.

**Related files:**
- `lib/stock.ts`
- `lib/authz.ts`
- `lib/reorder.ts`
- `lib/order-finance.ts`
- `lib/settings.ts`
- `app/(dashboard)/orders/new/page.tsx`

**Tables:** `AccessoryInventory`, `AccessoryStockMovement`, `Alert`, `AuditLog`, `BusinessSettings`, `ClothInventory`, `Customer`, `CustomerEnquiry`, `GarmentPattern`, `Measurement`, `Order`, `POItem`, `PurchaseOrder`, `StockMovement`, `User`

---

### ⚙️ Service Layer

**Step 17** — `lib/order-finance.ts`

> data access for Order, PaymentInstallment, PurchaseOrder

**Data flow:** API DELETE /api/installments/{id}, PATCH /api/installments/{id}, PATCH /api/orders/{id} and 8 more → installmentsPaid, lockOrder, lockPurchaseOrder and 1 more → Order (reads), PaymentInstallment (reads, writes), PurchaseOrder (reads).

**Related files:**
- `app/api/orders/[id]/items/[itemId]/route.ts`
- `app/api/orders/[id]/items/[itemId]/status/route.ts`
- `app/api/orders/[id]/payments/route.ts`
- `app/api/orders/[id]/route.ts`
- `app/api/orders/[id]/split/route.ts`
- `app/api/orders/route.ts`

**Tables:** `Order`, `PaymentInstallment`, `PurchaseOrder`

---
