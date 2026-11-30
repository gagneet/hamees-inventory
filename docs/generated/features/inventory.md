<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: inventory

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("inventory"))
    m1["Pages"]
      m2["/inventory/cloth/#123;id#125;"]
      m3["/inventory"]
      m4["/inventory/accessories/#123;id#125;"]
    m5["API"]
      m6["DELETE /api/inventory/cloth/#123;id#125;"]
      m7["POST /api/inventory/accessories"]
      m8["GET /api/inventory/cloth/#123;id#125;/history"]
      m9["GET /api/inventory/low-stock"]
      m10["PATCH /api/inventory/cloth/#123;id#125;"]
      m11["POST /api/inventory/cloth/#123;id#125;/adjust-stock"]
      m12["GET /api/inventory/accessories"]
      m13["GET /api/inventory/barcode"]
      m14["POST /api/inventory/reorder/run"]
      m15["GET /api/inventory/reorder"]
      m16["GET /api/inventory/accessories/#123;id#125;"]
      m17["GET /api/inventory/cloth"]
      m18["GET /api/inventory/cloth/#123;id#125;"]
      m19["POST /api/inventory/cloth"]
      m20["PATCH /api/inventory/accessories/#123;id#125;"]
      m21["DELETE /api/inventory/accessories/#123;id#125;"]
    m22["Code: router"]
      m23["app/api/inventory/accessories/#91;id#93;/route.ts"]
      m24["app/api/inventory/accessories/route.ts"]
      m25["app/api/inventory/barcode/route.ts"]
      m26["app/api/inventory/cloth/#91;id#93;/adjust-stock/route.ts"]
      m27["app/api/inventory/cloth/#91;id#93;/history/route.ts"]
      m28["app/api/inventory/cloth/#91;id#93;/route.ts"]
      m29["app/api/inventory/cloth/route.ts"]
      m30["app/api/inventory/low-stock/route.ts"]
      m31["app/api/inventory/reorder/route.ts"]
      m32["app/api/inventory/reorder/run/route.ts"]
    m33["Code: service"]
      m34["lib/audit.ts"]
      m35["lib/purchase-order-items.ts"]
      m36["lib/reorder.ts"]
      m37["lib/settings.ts"]
      m38["lib/stock.ts"]
    m39["Code: model"]
      m40["prisma/migrations/0_init/migration.sql"]
      m41["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m42["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m43["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m44["prisma/schema.prisma"]
      m45["scripts/fix-ownership.sql"]
    m46["Code: frontend"]
      m47["app/(dashboard)/inventory/accessories/#91;id#93;/page.tsx"]
      m48["app/(dashboard)/inventory/cloth/#91;id#93;/page.tsx"]
      m49["app/(dashboard)/inventory/page.tsx"]
      m50["components/InventoryPageClient.tsx"]
      m51["components/dashboard/inventory-stock-dialog.tsx"]
      m52["components/dashboard/inventory-summary.tsx"]
      m53["components/inventory/accessory-edit-form.tsx"]
      m54["components/inventory/cloth-edit-form.tsx"]
      m55["components/inventory/stock-movement-history.tsx"]
      m56["components/orders/order-item-edit.tsx"]
      m57["components/purchase-orders/po-line-editor.tsx"]
      m58["components/purchase-orders/reorder-suggestions.tsx"]
    m59["Stores"]
      m60["ClothInventory (PostgreSQL table)"]
      m61["POItem (PostgreSQL table)"]
      m62["BusinessSettings (PostgreSQL table)"]
      m63["AccessoryInventory (PostgreSQL table)"]
      m64["StockMovement (PostgreSQL table)"]
      m65["Order (PostgreSQL table)"]
      m66["AuditLog (PostgreSQL table)"]
      m67["PurchaseOrder (PostgreSQL table)"]
      m68["Alert (PostgreSQL table)"]
      m69["SupplierPrice (PostgreSQL table)"]
      m70["User (PostgreSQL table)"]
      m71["AccessoryStockMovement (PostgreSQL table)"]
    m72["Gaps"]
      m73["API_HANDLER_WITHOUT_STATIC_CALLER app/api/inventory/accessories/#91;id#93;/route.ts"]
      m74["API_HANDLER_WITHOUT_STATIC_CALLER app/api/inventory/cloth/#91;id#93;/adjust-stock/rout"]
      m75["API_HANDLER_WITHOUT_STATIC_CALLER app/api/inventory/cloth/#91;id#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| DELETE | `/api/inventory/cloth/{id}` | app/api/inventory/cloth/[id]/route.ts:223 | none found | ClothInventory | exact |
| POST | `/api/inventory/accessories` | app/api/inventory/accessories/route.ts:124 | components/InventoryPageClient.tsx:405 | AccessoryInventory | exact |
| GET | `/api/inventory/cloth/{id}/history` | app/api/inventory/cloth/[id]/history/route.ts:24 | components/inventory/stock-movement-history.tsx:41 | ClothInventory, Order, StockMovement | exact |
| GET | `/api/inventory/low-stock` | app/api/inventory/low-stock/route.ts:55 | components/dashboard/inventory-stock-dialog.tsx:70, components/dashboard/inventory-summary.tsx:61 | AccessoryInventory, ClothInventory | exact |
| PATCH | `/api/inventory/cloth/{id}` | app/api/inventory/cloth/[id]/route.ts:114 | components/inventory/cloth-edit-form.tsx:84 | Alert, AuditLog, BusinessSettings, ClothInventory, POItem, PurchaseOrder, StockMovement | exact |
| POST | `/api/inventory/cloth/{id}/adjust-stock` | app/api/inventory/cloth/[id]/adjust-stock/route.ts:38 | none found | Alert, AuditLog, BusinessSettings, ClothInventory, POItem, PurchaseOrder, StockMovement | exact |
| GET | `/api/inventory/accessories` | app/api/inventory/accessories/route.ts:41 | app/(dashboard)/garment-types/[id]/edit/page.tsx:83, app/(dashboard)/garment-types/new/page.tsx:77, app/(dashboard)/orders/new/page.tsx:261, app/(dashboard)/purchase-orders/[id]/page.tsx:234, components/InventoryPageClient.tsx:255 | AccessoryInventory | exact |
| GET | `/api/inventory/barcode` | app/api/inventory/barcode/route.ts:23 | components/InventoryPageClient.tsx:312 | AccessoryInventory, ClothInventory | exact |
| POST | `/api/inventory/reorder/run` | app/api/inventory/reorder/run/route.ts:35 | components/purchase-orders/reorder-suggestions.tsx:103 | AccessoryInventory, Alert, AuditLog, BusinessSettings, ClothInventory, POItem, PurchaseOrder, SupplierPrice | exact |
| GET | `/api/inventory/reorder` | app/api/inventory/reorder/route.ts:44 | components/purchase-orders/po-line-editor.tsx:76, components/purchase-orders/reorder-suggestions.tsx:83 | AccessoryInventory, BusinessSettings, ClothInventory, POItem, SupplierPrice | exact |
| GET | `/api/inventory/accessories/{id}` | app/api/inventory/accessories/[id]/route.ts:58 | components/inventory/accessory-edit-form.tsx:43 | AccessoryInventory, POItem | exact |
| GET | `/api/inventory/cloth` | app/api/inventory/cloth/route.ts:52 | app/(dashboard)/orders/new/page.tsx:243, app/(dashboard)/orders/page.tsx:148, app/(dashboard)/purchase-orders/[id]/page.tsx:224, components/InventoryPageClient.tsx:243, components/orders/order-item-edit.tsx:89 | ClothInventory | exact |
| GET | `/api/inventory/cloth/{id}` | app/api/inventory/cloth/[id]/route.ts:68 | components/inventory/cloth-edit-form.tsx:39 | ClothInventory, POItem | exact |
| POST | `/api/inventory/cloth` | app/api/inventory/cloth/route.ts:133 | components/InventoryPageClient.tsx:362 | ClothInventory, StockMovement, User | exact |
| PATCH | `/api/inventory/accessories/{id}` | app/api/inventory/accessories/[id]/route.ts:100 | components/inventory/accessory-edit-form.tsx:81 | AccessoryInventory, AccessoryStockMovement, Alert, AuditLog, BusinessSettings, POItem, PurchaseOrder | exact |
| DELETE | `/api/inventory/accessories/{id}` | app/api/inventory/accessories/[id]/route.ts:213 | none found | AccessoryInventory | exact |

## Pages

| Route | File |
|---|---|
| `/inventory/cloth/{id}` | app/(dashboard)/inventory/cloth/[id]/page.tsx |
| `/inventory` | app/(dashboard)/inventory/page.tsx |
| `/inventory/accessories/{id}` | app/(dashboard)/inventory/accessories/[id]/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/inventory/accessories/[id]/page.tsx | frontend |
| app/(dashboard)/inventory/cloth/[id]/page.tsx | frontend |
| app/(dashboard)/inventory/page.tsx | frontend |
| app/api/inventory/accessories/[id]/route.ts | router |
| app/api/inventory/accessories/route.ts | router |
| app/api/inventory/barcode/route.ts | router |
| app/api/inventory/cloth/[id]/adjust-stock/route.ts | router |
| app/api/inventory/cloth/[id]/history/route.ts | router |
| app/api/inventory/cloth/[id]/route.ts | router |
| app/api/inventory/cloth/route.ts | router |
| app/api/inventory/low-stock/route.ts | router |
| app/api/inventory/reorder/route.ts | router |
| app/api/inventory/reorder/run/route.ts | router |
| components/InventoryPageClient.tsx | frontend |
| components/dashboard/inventory-stock-dialog.tsx | frontend |
| components/dashboard/inventory-summary.tsx | frontend |
| components/inventory/accessory-edit-form.tsx | frontend |
| components/inventory/cloth-edit-form.tsx | frontend |
| components/inventory/stock-movement-history.tsx | frontend |
| components/orders/order-item-edit.tsx | frontend |
| components/purchase-orders/po-line-editor.tsx | frontend |
| components/purchase-orders/reorder-suggestions.tsx | frontend |
| lib/audit.ts | service |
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

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/inventory/accessories/[id]/route.ts | No static frontend caller was found for DELETE /api/inventory/accessories/{dynamic}. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/inventory/cloth/[id]/adjust-stock/route.ts | No static frontend caller was found for POST /api/inventory/cloth/{dynamic}/adjust-stock. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/inventory/cloth/[id]/route.ts | No static frontend caller was found for DELETE /api/inventory/cloth/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query inventory`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `DELETE /api/inventory/cloth/{id}` | feature endpoint | no static caller found → DELETE /api/inventory/cloth/{id} → app/api/inventory/cloth/[id]/route.ts:223 → ClothInventory | the client and handler locations, then each store boundary | exact |
| `POST /api/inventory/accessories` | feature endpoint | components/InventoryPageClient.tsx:405 → POST /api/inventory/accessories → app/api/inventory/accessories/route.ts:124 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/cloth/{id}/history` | feature endpoint | components/inventory/stock-movement-history.tsx:41 → GET /api/inventory/cloth/{id}/history → app/api/inventory/cloth/[id]/history/route.ts:24 → ClothInventory → Order → StockMovement | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/low-stock` | feature endpoint | components/dashboard/inventory-stock-dialog.tsx:70 → components/dashboard/inventory-summary.tsx:61 → GET /api/inventory/low-stock → app/api/inventory/low-stock/route.ts:55 → AccessoryInventory → ClothInventory | the client and handler locations, then each store boundary | exact |
| `PATCH /api/inventory/cloth/{id}` | feature endpoint | components/inventory/cloth-edit-form.tsx:84 → PATCH /api/inventory/cloth/{id} → app/api/inventory/cloth/[id]/route.ts:114 → Alert → AuditLog → BusinessSettings → ClothInventory → POItem → PurchaseOrder → StockMovement | the client and handler locations, then each store boundary | exact |
| `POST /api/inventory/cloth/{id}/adjust-stock` | feature endpoint | no static caller found → POST /api/inventory/cloth/{id}/adjust-stock → app/api/inventory/cloth/[id]/adjust-stock/route.ts:38 → Alert → AuditLog → BusinessSettings → ClothInventory → POItem → PurchaseOrder → StockMovement | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/accessories` | feature endpoint | app/(dashboard)/garment-types/[id]/edit/page.tsx:83 → app/(dashboard)/garment-types/new/page.tsx:77 → app/(dashboard)/orders/new/page.tsx:261 → app/(dashboard)/purchase-orders/[id]/page.tsx:234 → components/InventoryPageClient.tsx:255 → GET /api/inventory/accessories → app/api/inventory/accessories/route.ts:41 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/barcode` | feature endpoint | components/InventoryPageClient.tsx:312 → GET /api/inventory/barcode → app/api/inventory/barcode/route.ts:23 → AccessoryInventory → ClothInventory | the client and handler locations, then each store boundary | exact |
| `POST /api/inventory/reorder/run` | feature endpoint | components/purchase-orders/reorder-suggestions.tsx:103 → POST /api/inventory/reorder/run → app/api/inventory/reorder/run/route.ts:35 → AccessoryInventory → Alert → AuditLog → BusinessSettings → ClothInventory → POItem → PurchaseOrder → SupplierPrice | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/reorder` | feature endpoint | components/purchase-orders/po-line-editor.tsx:76 → components/purchase-orders/reorder-suggestions.tsx:83 → GET /api/inventory/reorder → app/api/inventory/reorder/route.ts:44 → AccessoryInventory → BusinessSettings → ClothInventory → POItem → SupplierPrice | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/accessories/{id}` | feature endpoint | components/inventory/accessory-edit-form.tsx:43 → GET /api/inventory/accessories/{id} → app/api/inventory/accessories/[id]/route.ts:58 → AccessoryInventory → POItem | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/cloth` | feature endpoint | app/(dashboard)/orders/new/page.tsx:243 → app/(dashboard)/orders/page.tsx:148 → app/(dashboard)/purchase-orders/[id]/page.tsx:224 → components/InventoryPageClient.tsx:243 → components/orders/order-item-edit.tsx:89 → GET /api/inventory/cloth → app/api/inventory/cloth/route.ts:52 → ClothInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/cloth/{id}` | feature endpoint | components/inventory/cloth-edit-form.tsx:39 → GET /api/inventory/cloth/{id} → app/api/inventory/cloth/[id]/route.ts:68 → ClothInventory → POItem | the client and handler locations, then each store boundary | exact |
| `POST /api/inventory/cloth` | feature endpoint | components/InventoryPageClient.tsx:362 → POST /api/inventory/cloth → app/api/inventory/cloth/route.ts:133 → ClothInventory → StockMovement → User | the client and handler locations, then each store boundary | exact |
| `PATCH /api/inventory/accessories/{id}` | feature endpoint | components/inventory/accessory-edit-form.tsx:81 → PATCH /api/inventory/accessories/{id} → app/api/inventory/accessories/[id]/route.ts:100 → AccessoryInventory → AccessoryStockMovement → Alert → AuditLog → BusinessSettings → POItem → PurchaseOrder | the client and handler locations, then each store boundary | exact |
| `DELETE /api/inventory/accessories/{id}` | feature endpoint | no static caller found → DELETE /api/inventory/accessories/{id} → app/api/inventory/accessories/[id]/route.ts:213 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
