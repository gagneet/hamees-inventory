# FeatureTrace Tour: `bulk-upload`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:bulk-upload` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `AccessoryInventory`, `Alert`, `BusinessSettings`, `ClothInventory`, `Customer`, `DesignUpload`, `Expense`, `GarmentAccessory`, `GarmentPattern`, `Measurement`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `Supplier`, `SupplierPrice`, `UploadHistory`, `User` |
| Files in chain | 8 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/bulk-upload/page.tsx`

> page /bulk-upload

**Data flow:** page /bulk-upload → GET /api/bulk-upload/download-template, POST /api/bulk-upload/preview, POST /api/bulk-upload/process → AccessoryInventory, Alert, BusinessSettings and 18 more.

**Related files:**
- `app/api/bulk-upload/download-template/route.ts`
- `app/api/bulk-upload/preview/route.ts`
- `app/api/bulk-upload/process/route.ts`

---

### 🔌 Router Layer

**Step 2** — `app/api/bulk-upload/download-template/route.ts`

> API GET /api/bulk-upload/download-template

**Data flow:** page /bulk-upload → GET /api/bulk-upload/download-template → AccessoryInventory, Alert, ClothInventory and 16 more.

**Related files:**
- `lib/excel-export.ts`
- `app/(dashboard)/bulk-upload/page.tsx`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`, `Customer`, `DesignUpload`, `Expense`, `GarmentAccessory`, `GarmentPattern`, `Measurement`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `Supplier`, `SupplierPrice`, `User`

---

**Step 3** — `app/api/bulk-upload/history/route.ts`

> API GET /api/bulk-upload/history

**Data flow:** no static caller found → GET /api/bulk-upload/history → UploadHistory.

**Tables:** `UploadHistory`

---

**Step 4** — `app/api/bulk-upload/preview/route.ts`

> API POST /api/bulk-upload/preview

**Data flow:** page /bulk-upload → POST /api/bulk-upload/preview → BusinessSettings, ClothInventory, Customer and 3 more.

**Related files:**
- `lib/excel-upload.ts`
- `lib/phone-lookup.ts`
- `lib/settings.ts`
- `app/(dashboard)/bulk-upload/page.tsx`

**Tables:** `BusinessSettings`, `ClothInventory`, `Customer`, `GarmentPattern`, `Supplier`, `User`

---

**Step 5** — `app/api/bulk-upload/process/route.ts`

> API POST /api/bulk-upload/process

**Data flow:** page /bulk-upload → POST /api/bulk-upload/process → AccessoryInventory, BusinessSettings, ClothInventory and 6 more.

**Related files:**
- `lib/excel-processor.ts`
- `lib/excel-upload.ts`
- `lib/phone-lookup.ts`
- `lib/settings.ts`
- `app/(dashboard)/bulk-upload/page.tsx`

**Tables:** `AccessoryInventory`, `BusinessSettings`, `ClothInventory`, `Customer`, `GarmentPattern`, `Measurement`, `Supplier`, `UploadHistory`, `User`

---

### ⚙️ Service Layer

**Step 6** — `lib/excel-export.ts`

> data access for AccessoryInventory, Alert, ClothInventory and 16 more

**Data flow:** API GET /api/bulk-upload/download-template → buildExportWorkbook.fetchData → AccessoryInventory (reads), Alert (reads), ClothInventory (reads) and 16 more.

**Related files:**
- `app/api/bulk-upload/download-template/route.ts`

**Tables:** `AccessoryInventory`, `Alert`, `ClothInventory`, `Customer`, `DesignUpload`, `Expense`, `GarmentAccessory`, `GarmentPattern`, `Measurement`, `Order`, `OrderHistory`, `OrderItem`, `POItem`, `PaymentInstallment`, `PurchaseOrder`, `StockMovement`, `Supplier`, `SupplierPrice`, `User`

---

**Step 7** — `lib/excel-processor.ts`

> data access for AccessoryInventory, ClothInventory, Customer and 4 more

**Data flow:** API POST /api/bulk-upload/process → insertOrUpdateRecord, processExcelUpload → AccessoryInventory (reads, writes), ClothInventory (reads, writes), Customer (reads, writes) and 4 more.

**Related files:**
- `app/api/bulk-upload/process/route.ts`

**Tables:** `AccessoryInventory`, `ClothInventory`, `Customer`, `GarmentPattern`, `Measurement`, `Supplier`, `UploadHistory`

---

**Step 8** — `lib/excel-upload.ts`

> data access for ClothInventory, Customer, GarmentPattern and 2 more

**Data flow:** API POST /api/bulk-upload/preview, POST /api/bulk-upload/process → detectDuplicates, validateRelations → ClothInventory (reads), Customer (reads), GarmentPattern (reads) and 2 more.

**Related files:**
- `app/api/bulk-upload/preview/route.ts`
- `app/api/bulk-upload/process/route.ts`
- `lib/excel-processor.ts`

**Tables:** `ClothInventory`, `Customer`, `GarmentPattern`, `Supplier`, `User`

---
