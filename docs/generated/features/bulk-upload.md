<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: bulk-upload

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("bulk-upload"))
    m1["Pages"]
      m2["/bulk-upload"]
    m3["API"]
      m4["GET /api/bulk-upload/download-template"]
      m5["GET /api/bulk-upload/history"]
      m6["POST /api/bulk-upload/preview"]
      m7["POST /api/bulk-upload/process"]
    m8["Code: router"]
      m9["app/api/bulk-upload/download-template/route.ts"]
      m10["app/api/bulk-upload/history/route.ts"]
      m11["app/api/bulk-upload/preview/route.ts"]
      m12["app/api/bulk-upload/process/route.ts"]
    m13["Code: service"]
      m14["lib/excel-export.ts"]
      m15["lib/excel-processor.ts"]
      m16["lib/excel-upload.ts"]
      m17["lib/phone-lookup.ts"]
      m18["lib/settings.ts"]
    m19["Code: model"]
      m20["prisma/migrations/0_init/migration.sql"]
      m21["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m22["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m23["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m24["prisma/schema.prisma"]
      m25["scripts/fix-ownership.sql"]
    m26["Code: frontend"]
      m27["app/(dashboard)/bulk-upload/page.tsx"]
    m28["Stores"]
      m29["User (PostgreSQL table)"]
      m30["Supplier (PostgreSQL table)"]
      m31["ClothInventory (PostgreSQL table)"]
      m32["AccessoryInventory (PostgreSQL table)"]
      m33["Customer (PostgreSQL table)"]
      m34["GarmentPattern (PostgreSQL table)"]
      m35["GarmentAccessory (PostgreSQL table)"]
      m36["Measurement (PostgreSQL table)"]
      m37["Order (PostgreSQL table)"]
      m38["OrderItem (PostgreSQL table)"]
      m39["PurchaseOrder (PostgreSQL table)"]
      m40["POItem (PostgreSQL table)"]
      m41["PaymentInstallment (PostgreSQL table)"]
      m42["OrderHistory (PostgreSQL table)"]
      m43["DesignUpload (PostgreSQL table)"]
      m44["StockMovement (PostgreSQL table)"]
      m45["SupplierPrice (PostgreSQL table)"]
      m46["Alert (PostgreSQL table)"]
      m47["Expense (PostgreSQL table)"]
      m48["UploadHistory (PostgreSQL table)"]
      m49["BusinessSettings (PostgreSQL table)"]
    m50["Gaps"]
      m51["API_HANDLER_WITHOUT_STATIC_CALLER app/api/bulk-upload/history/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/bulk-upload/download-template` | app/api/bulk-upload/download-template/route.ts:20 | app/(dashboard)/bulk-upload/page.tsx:132 | AccessoryInventory, Alert, ClothInventory, Customer, DesignUpload, Expense, GarmentAccessory, GarmentPattern, Measurement, Order, OrderHistory, OrderItem, POItem, PaymentInstallment, PurchaseOrder, StockMovement, Supplier, SupplierPrice, User | exact |
| GET | `/api/bulk-upload/history` | app/api/bulk-upload/history/route.ts:16 | none found | UploadHistory | exact |
| POST | `/api/bulk-upload/preview` | app/api/bulk-upload/preview/route.ts:21 | app/(dashboard)/bulk-upload/page.tsx:72 | BusinessSettings, ClothInventory, Customer, GarmentPattern, Supplier, User | exact |
| POST | `/api/bulk-upload/process` | app/api/bulk-upload/process/route.ts:22 | app/(dashboard)/bulk-upload/page.tsx:110 | AccessoryInventory, BusinessSettings, ClothInventory, Customer, GarmentPattern, Measurement, Supplier, UploadHistory, User | exact |

## Pages

| Route | File |
|---|---|
| `/bulk-upload` | app/(dashboard)/bulk-upload/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/bulk-upload/page.tsx | frontend |
| app/api/bulk-upload/download-template/route.ts | router |
| app/api/bulk-upload/history/route.ts | router |
| app/api/bulk-upload/preview/route.ts | router |
| app/api/bulk-upload/process/route.ts | router |
| lib/excel-export.ts | service |
| lib/excel-processor.ts | service |
| lib/excel-upload.ts | service |
| lib/phone-lookup.ts | service |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/customers`
- `GET /api/orders`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/bulk-upload/history/route.ts | No static frontend caller was found for GET /api/bulk-upload/history. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query bulk-upload`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/bulk-upload/download-template` | feature endpoint | app/(dashboard)/bulk-upload/page.tsx:132 → GET /api/bulk-upload/download-template → app/api/bulk-upload/download-template/route.ts:20 → AccessoryInventory → Alert → ClothInventory → Customer → DesignUpload → Expense → GarmentAccessory → GarmentPattern → Measurement → Order → OrderHistory → OrderItem → POItem → PaymentInstallment → PurchaseOrder → StockMovement → Supplier → SupplierPrice → User | the client and handler locations, then each store boundary | exact |
| `GET /api/bulk-upload/history` | feature endpoint | no static caller found → GET /api/bulk-upload/history → app/api/bulk-upload/history/route.ts:16 → UploadHistory | the client and handler locations, then each store boundary | exact |
| `POST /api/bulk-upload/preview` | feature endpoint | app/(dashboard)/bulk-upload/page.tsx:72 → POST /api/bulk-upload/preview → app/api/bulk-upload/preview/route.ts:21 → BusinessSettings → ClothInventory → Customer → GarmentPattern → Supplier → User | the client and handler locations, then each store boundary | exact |
| `POST /api/bulk-upload/process` | feature endpoint | app/(dashboard)/bulk-upload/page.tsx:110 → POST /api/bulk-upload/process → app/api/bulk-upload/process/route.ts:22 → AccessoryInventory → BusinessSettings → ClothInventory → Customer → GarmentPattern → Measurement → Supplier → UploadHistory → User | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
