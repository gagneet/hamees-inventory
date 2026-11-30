<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: purchase-orders

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("purchase-orders"))
    m1["Pages"]
      m2["/purchase-orders/new"]
      m3["/purchase-orders"]
      m4["/purchase-orders/#123;id#125;"]
    m5["API"]
      m6["GET /api/purchase-orders"]
      m7["PATCH /api/purchase-orders/#123;id#125;"]
      m8["POST /api/purchase-orders/#123;id#125;/receive"]
      m9["POST /api/purchase-orders/#123;id#125;/payment"]
      m10["GET /api/purchase-orders/#123;id#125;"]
      m11["DELETE /api/purchase-orders/#123;id#125;"]
      m12["POST /api/purchase-orders"]
    m13["Code: router"]
      m14["app/api/purchase-orders/#91;id#93;/payment/route.ts"]
      m15["app/api/purchase-orders/#91;id#93;/receive/route.ts"]
      m16["app/api/purchase-orders/#91;id#93;/route.ts"]
      m17["app/api/purchase-orders/route.ts"]
    m18["Code: service"]
      m19["lib/audit.ts"]
      m20["lib/order-finance.ts"]
      m21["lib/purchase-order-items.ts"]
      m22["lib/reorder.ts"]
      m23["lib/settings.ts"]
      m24["lib/stock.ts"]
    m25["Code: model"]
      m26["prisma/migrations/0_init/migration.sql"]
      m27["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m28["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m29["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m30["prisma/schema.prisma"]
      m31["scripts/fix-ownership.sql"]
    m32["Code: frontend"]
      m33["app/(dashboard)/purchase-orders/#91;id#93;/page.tsx"]
      m34["app/(dashboard)/purchase-orders/new/page.tsx"]
      m35["app/(dashboard)/purchase-orders/page.tsx"]
      m36["components/dashboard/create-po-dialog.tsx"]
      m37["components/dashboard/pending-pos-dialog.tsx"]
    m38["Stores"]
      m39["PurchaseOrder (PostgreSQL table)"]
      m40["POItem (PostgreSQL table)"]
      m41["BusinessSettings (PostgreSQL table)"]
      m42["ClothInventory (PostgreSQL table)"]
      m43["AccessoryInventory (PostgreSQL table)"]
      m44["StockMovement (PostgreSQL table)"]
      m45["AccessoryStockMovement (PostgreSQL table)"]
      m46["AuditLog (PostgreSQL table)"]
      m47["Alert (PostgreSQL table)"]
      m48["Supplier (PostgreSQL table)"]
    m49["Gaps"]
      m50["DYNAMIC_HTTP_REQUEST app/(dashboard)/purchase-orders/page.tsx:108"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/purchase-orders` | app/api/purchase-orders/route.ts:106 | components/dashboard/pending-pos-dialog.tsx:76 | PurchaseOrder | exact |
| PATCH | `/api/purchase-orders/{id}` | app/api/purchase-orders/[id]/route.ts:113 | app/(dashboard)/purchase-orders/[id]/page.tsx:335 | BusinessSettings, POItem, PurchaseOrder | exact |
| POST | `/api/purchase-orders/{id}/receive` | app/api/purchase-orders/[id]/receive/route.ts:59 | app/(dashboard)/purchase-orders/[id]/page.tsx:256 | AccessoryInventory, AccessoryStockMovement, ClothInventory, POItem, PurchaseOrder, StockMovement | exact |
| POST | `/api/purchase-orders/{id}/payment` | app/api/purchase-orders/[id]/payment/route.ts:47 | app/(dashboard)/purchase-orders/[id]/page.tsx:294 | BusinessSettings, PurchaseOrder | exact |
| GET | `/api/purchase-orders/{id}` | app/api/purchase-orders/[id]/route.ts:67 | app/(dashboard)/purchase-orders/[id]/page.tsx:192 | PurchaseOrder | exact |
| DELETE | `/api/purchase-orders/{id}` | app/api/purchase-orders/[id]/route.ts:232 | app/(dashboard)/purchase-orders/[id]/page.tsx:368 | Alert, AuditLog, BusinessSettings, POItem, PurchaseOrder | exact |
| POST | `/api/purchase-orders` | app/api/purchase-orders/route.ts:168 | app/(dashboard)/purchase-orders/new/page.tsx:118, components/dashboard/create-po-dialog.tsx:142 | AccessoryInventory, Alert, AuditLog, BusinessSettings, ClothInventory, POItem, PurchaseOrder, Supplier | exact |

## Pages

| Route | File |
|---|---|
| `/purchase-orders/new` | app/(dashboard)/purchase-orders/new/page.tsx |
| `/purchase-orders` | app/(dashboard)/purchase-orders/page.tsx |
| `/purchase-orders/{id}` | app/(dashboard)/purchase-orders/[id]/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/purchase-orders/[id]/page.tsx | frontend |
| app/(dashboard)/purchase-orders/new/page.tsx | frontend |
| app/(dashboard)/purchase-orders/page.tsx | frontend |
| app/api/purchase-orders/[id]/payment/route.ts | router |
| app/api/purchase-orders/[id]/receive/route.ts | router |
| app/api/purchase-orders/[id]/route.ts | router |
| app/api/purchase-orders/route.ts | router |
| components/dashboard/create-po-dialog.tsx | frontend |
| components/dashboard/pending-pos-dialog.tsx | frontend |
| lib/audit.ts | service |
| lib/order-finance.ts | service |
| lib/purchase-order-items.ts | service |
| lib/reorder.ts | service |
| lib/settings.ts | service |
| lib/stock.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/customers`
- `GET /api/orders`
- `GET /api/suppliers`
- `GET /api/inventory/reorder`
- `POST /api/inventory/reorder/run`
- `GET /api/inventory/accessories`
- `GET /api/inventory/cloth`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| DYNAMIC_HTTP_REQUEST | info | app/(dashboard)/purchase-orders/page.tsx:108 | HTTP URL or method requires runtime values. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query purchase-orders`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/purchase-orders` | feature endpoint | components/dashboard/pending-pos-dialog.tsx:76 → GET /api/purchase-orders → app/api/purchase-orders/route.ts:106 → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `PATCH /api/purchase-orders/{id}` | feature endpoint | app/(dashboard)/purchase-orders/[id]/page.tsx:335 → PATCH /api/purchase-orders/{id} → app/api/purchase-orders/[id]/route.ts:113 → BusinessSettings → POItem → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `POST /api/purchase-orders/{id}/receive` | feature endpoint | app/(dashboard)/purchase-orders/[id]/page.tsx:256 → POST /api/purchase-orders/{id}/receive → app/api/purchase-orders/[id]/receive/route.ts:59 → AccessoryInventory → AccessoryStockMovement → ClothInventory → POItem → PurchaseOrder → StockMovement | the client and handler locations, then each store boundary | exact |
| `POST /api/purchase-orders/{id}/payment` | feature endpoint | app/(dashboard)/purchase-orders/[id]/page.tsx:294 → POST /api/purchase-orders/{id}/payment → app/api/purchase-orders/[id]/payment/route.ts:47 → BusinessSettings → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `GET /api/purchase-orders/{id}` | feature endpoint | app/(dashboard)/purchase-orders/[id]/page.tsx:192 → GET /api/purchase-orders/{id} → app/api/purchase-orders/[id]/route.ts:67 → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `DELETE /api/purchase-orders/{id}` | feature endpoint | app/(dashboard)/purchase-orders/[id]/page.tsx:368 → DELETE /api/purchase-orders/{id} → app/api/purchase-orders/[id]/route.ts:232 → Alert → AuditLog → BusinessSettings → POItem → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `POST /api/purchase-orders` | feature endpoint | app/(dashboard)/purchase-orders/new/page.tsx:118 → components/dashboard/create-po-dialog.tsx:142 → POST /api/purchase-orders → app/api/purchase-orders/route.ts:168 → AccessoryInventory → Alert → AuditLog → BusinessSettings → ClothInventory → POItem → PurchaseOrder → Supplier | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |
| `GET /api/suppliers` | outbound request | app/(dashboard)/purchase-orders/new/page.tsx:99 → components/dashboard/create-po-dialog.tsx:97 → GET /api/suppliers → app/api/suppliers/route.ts:23 → Supplier | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/reorder` | outbound request | no static caller found → GET /api/inventory/reorder → app/api/inventory/reorder/route.ts:44 → AccessoryInventory → BusinessSettings → ClothInventory → POItem → SupplierPrice | the client and handler locations, then each store boundary | exact |
| `POST /api/inventory/reorder/run` | outbound request | no static caller found → POST /api/inventory/reorder/run → app/api/inventory/reorder/run/route.ts:35 → AccessoryInventory → Alert → AuditLog → BusinessSettings → ClothInventory → POItem → PurchaseOrder → SupplierPrice | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/accessories` | outbound request | app/(dashboard)/purchase-orders/[id]/page.tsx:234 → GET /api/inventory/accessories → app/api/inventory/accessories/route.ts:41 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/cloth` | outbound request | app/(dashboard)/purchase-orders/[id]/page.tsx:224 → GET /api/inventory/cloth → app/api/inventory/cloth/route.ts:52 → ClothInventory | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
