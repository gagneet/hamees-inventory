<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: orders

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("orders"))
    m1["Pages"]
      m2["/orders/#123;id#125;"]
      m3["/orders/production"]
      m4["/orders/new"]
      m5["/orders"]
    m6["API"]
      m7["GET /api/orders/#123;id#125;"]
      m8["GET /api/orders"]
      m9["POST /api/orders/#123;id#125;/items/#123;itemId#125;/measurement"]
      m10["POST /api/orders/#123;id#125;/installments"]
      m11["POST /api/orders/#123;id#125;/payments"]
      m12["PATCH /api/orders/#123;id#125;/items/#123;itemId#125;"]
      m13["PATCH /api/orders/#123;id#125;/status"]
      m14["POST /api/orders/#123;id#125;/tailor-notes"]
      m15["PATCH /api/orders/#123;id#125;/items/#123;itemId#125;/status"]
      m16["GET /api/orders/#123;id#125;/installments"]
      m17["POST /api/orders"]
      m18["PATCH /api/orders/#123;id#125;"]
      m19["POST /api/orders/#123;id#125;/split"]
    m20["Code: router"]
      m21["app/api/orders/#91;id#93;/installments/route.ts"]
      m22["app/api/orders/#91;id#93;/items/#91;itemId#93;/measurement/route.ts"]
      m23["app/api/orders/#91;id#93;/items/#91;itemId#93;/route.ts"]
      m24["app/api/orders/#91;id#93;/items/#91;itemId#93;/status/route.ts"]
      m25["app/api/orders/#91;id#93;/payments/route.ts"]
      m26["app/api/orders/#91;id#93;/route.ts"]
      m27["app/api/orders/#91;id#93;/split/route.ts"]
      m28["app/api/orders/#91;id#93;/status/route.ts"]
      m29["app/api/orders/#91;id#93;/tailor-notes/route.ts"]
      m30["app/api/orders/route.ts"]
    m31["Code: service"]
      m32["lib/audit.ts"]
      m33["lib/authz.ts"]
      m34["lib/item-status.ts"]
      m35["lib/order-finance.ts"]
      m36["lib/reorder.ts"]
      m37["lib/settings.ts"]
      m38["lib/stock.ts"]
    m39["Code: model"]
      m40["prisma/migrations/0_init/migration.sql"]
      m41["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m42["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m43["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m44["prisma/migrations/20260912120000_customer_enquiry/migration.sql"]
      m45["prisma/migrations/20260912130000_enquiry_kind/migration.sql"]
      m46["prisma/schema.prisma"]
      m47["scripts/fix-ownership.sql"]
    m48["Code: frontend"]
      m49["app/(dashboard)/orders/#91;id#93;/page.tsx"]
      m50["app/(dashboard)/orders/new/page.tsx"]
      m51["app/(dashboard)/orders/page.tsx"]
      m52["app/(dashboard)/orders/production/page.tsx"]
      m53["components/command-palette.tsx"]
      m54["components/orders/add-order-item-measurement-dialog.tsx"]
      m55["components/orders/customer-selector.tsx"]
      m56["components/orders/item-status-control.tsx"]
      m57["components/orders/order-actions.tsx"]
      m58["components/orders/order-item-detail-dialog.tsx"]
      m59["components/orders/order-item-edit.tsx"]
      m60["components/orders/record-payment-dialog.tsx"]
      m61["components/orders/split-order-dialog.tsx"]
      m62["components/orders/tailor-kanban.tsx"]
      m63["components/payment-installments.tsx"]
    m64["Stores"]
      m65["BusinessSettings (PostgreSQL table)"]
      m66["Order (PostgreSQL table)"]
      m67["OrderItem (PostgreSQL table)"]
      m68["Measurement (PostgreSQL table)"]
      m69["PaymentInstallment (PostgreSQL table)"]
      m70["OrderHistory (PostgreSQL table)"]
      m71["AuditLog (PostgreSQL table)"]
      m72["User (PostgreSQL table)"]
      m73["ClothInventory (PostgreSQL table)"]
      m74["PurchaseOrder (PostgreSQL table)"]
      m75["POItem (PostgreSQL table)"]
      m76["Alert (PostgreSQL table)"]
      m77["StockMovement (PostgreSQL table)"]
      m78["AccessoryStockMovement (PostgreSQL table)"]
      m79["AccessoryInventory (PostgreSQL table)"]
      m80["CustomerEnquiry (PostgreSQL table)"]
      m81["Customer (PostgreSQL table)"]
      m82["GarmentPattern (PostgreSQL table)"]
    m83["Gaps"]
      m84["API_HANDLER_WITHOUT_STATIC_CALLER app/api/orders/#91;id#93;/installments/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/orders/{id}` | app/api/orders/[id]/route.ts:54 | components/orders/customer-selector.tsx:369 | Order | exact |
| GET | `/api/orders` | app/api/orders/route.ts:101 | app/(dashboard)/orders/page.tsx:181, components/command-palette.tsx:119, components/orders/order-item-detail-dialog.tsx:284 | Order | exact |
| POST | `/api/orders/{id}/items/{itemId}/measurement` | app/api/orders/[id]/items/[itemId]/measurement/route.ts:88 | components/orders/add-order-item-measurement-dialog.tsx:224, components/orders/add-order-item-measurement-dialog.tsx:261 | Measurement, OrderItem | exact |
| POST | `/api/orders/{id}/installments` | app/api/orders/[id]/installments/route.ts:126 | none found | Order, PaymentInstallment | exact |
| POST | `/api/orders/{id}/payments` | app/api/orders/[id]/payments/route.ts:41 | components/orders/record-payment-dialog.tsx:83 | BusinessSettings, Order, OrderHistory, PaymentInstallment | exact |
| PATCH | `/api/orders/{id}/items/{itemId}` | app/api/orders/[id]/items/[itemId]/route.ts:50 | components/orders/order-item-edit.tsx:129 | Alert, AuditLog, BusinessSettings, ClothInventory, Order, OrderHistory, OrderItem, POItem, PaymentInstallment, PurchaseOrder, StockMovement, User | exact |
| PATCH | `/api/orders/{id}/status` | app/api/orders/[id]/status/route.ts:61 | components/orders/order-actions.tsx:191 | AccessoryInventory, AccessoryStockMovement, ClothInventory, Order, OrderHistory, OrderItem, StockMovement | exact |
| POST | `/api/orders/{id}/tailor-notes` | app/api/orders/[id]/tailor-notes/route.ts:24 | components/orders/order-item-detail-dialog.tsx:337 | Order, OrderHistory | exact |
| PATCH | `/api/orders/{id}/items/{itemId}/status` | app/api/orders/[id]/items/[itemId]/status/route.ts:45 | components/orders/item-status-control.tsx:73, components/orders/order-item-detail-dialog.tsx:311, components/orders/tailor-kanban.tsx:326 | Order, OrderHistory, OrderItem | exact |
| GET | `/api/orders/{id}/installments` | app/api/orders/[id]/installments/route.ts:35 | components/payment-installments.tsx:51 | Order | exact |
| POST | `/api/orders` | app/api/orders/route.ts:335 | app/(dashboard)/orders/new/page.tsx:615 | AccessoryInventory, AccessoryStockMovement, Alert, AuditLog, BusinessSettings, ClothInventory, Customer, CustomerEnquiry, GarmentPattern, Measurement, Order, POItem, PurchaseOrder, StockMovement, User | exact |
| PATCH | `/api/orders/{id}` | app/api/orders/[id]/route.ts:103 | components/orders/order-actions.tsx:216, components/orders/order-actions.tsx:253 | BusinessSettings, Order, OrderHistory, PaymentInstallment | exact |
| POST | `/api/orders/{id}/split` | app/api/orders/[id]/split/route.ts:89 | components/orders/split-order-dialog.tsx:129 | AccessoryStockMovement, BusinessSettings, Order, OrderHistory, OrderItem, PaymentInstallment | exact |

## Pages

| Route | File |
|---|---|
| `/orders/{id}` | app/(dashboard)/orders/[id]/page.tsx |
| `/orders/production` | app/(dashboard)/orders/production/page.tsx |
| `/orders/new` | app/(dashboard)/orders/new/page.tsx |
| `/orders` | app/(dashboard)/orders/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/orders/[id]/page.tsx | frontend |
| app/(dashboard)/orders/new/page.tsx | frontend |
| app/(dashboard)/orders/page.tsx | frontend |
| app/(dashboard)/orders/production/page.tsx | frontend |
| app/api/orders/[id]/installments/route.ts | router |
| app/api/orders/[id]/items/[itemId]/measurement/route.ts | router |
| app/api/orders/[id]/items/[itemId]/route.ts | router |
| app/api/orders/[id]/items/[itemId]/status/route.ts | router |
| app/api/orders/[id]/payments/route.ts | router |
| app/api/orders/[id]/route.ts | router |
| app/api/orders/[id]/split/route.ts | router |
| app/api/orders/[id]/status/route.ts | router |
| app/api/orders/[id]/tailor-notes/route.ts | router |
| app/api/orders/route.ts | router |
| components/command-palette.tsx | frontend |
| components/orders/add-order-item-measurement-dialog.tsx | frontend |
| components/orders/customer-selector.tsx | frontend |
| components/orders/item-status-control.tsx | frontend |
| components/orders/order-actions.tsx | frontend |
| components/orders/order-item-detail-dialog.tsx | frontend |
| components/orders/order-item-edit.tsx | frontend |
| components/orders/record-payment-dialog.tsx | frontend |
| components/orders/split-order-dialog.tsx | frontend |
| components/orders/tailor-kanban.tsx | frontend |
| components/payment-installments.tsx | frontend |
| lib/audit.ts | service |
| lib/authz.ts | service |
| lib/item-status.ts | service |
| lib/order-finance.ts | service |
| lib/reorder.ts | service |
| lib/settings.ts | service |
| lib/stock.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/migrations/20260912120000_customer_enquiry/migration.sql | model |
| prisma/migrations/20260912130000_enquiry_kind/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/garment-patterns/{dynamic}/accessories`
- `PATCH /api/customers/{dynamic}/measurements/{dynamic}`
- `PATCH /api/installments/{dynamic}`
- `GET /api/users`
- `POST /api/whatsapp/send`
- `POST /api/production/assign`
- `GET /api/inventory/cloth`
- `GET /api/customers`
- `GET /api/design-uploads`
- `DELETE /api/design-uploads/{dynamic}`
- `POST /api/design-uploads`
- `GET /api/design-uploads/{dynamic}`
- `GET /api/customers/{dynamic}/measurements`
- `GET /api/inventory/accessories`
- `GET /api/garment-patterns`
- `POST /api/customers`
- `GET /api/customers/{dynamic}`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/orders/[id]/installments/route.ts | No static frontend caller was found for POST /api/orders/{dynamic}/installments. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query orders`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/orders/{id}` | feature endpoint | components/orders/customer-selector.tsx:369 → GET /api/orders/{id} → app/api/orders/[id]/route.ts:54 → Order | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | feature endpoint | app/(dashboard)/orders/page.tsx:181 → components/command-palette.tsx:119 → components/orders/order-item-detail-dialog.tsx:284 → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |
| `POST /api/orders/{id}/items/{itemId}/measurement` | feature endpoint | components/orders/add-order-item-measurement-dialog.tsx:224 → components/orders/add-order-item-measurement-dialog.tsx:261 → POST /api/orders/{id}/items/{itemId}/measurement → app/api/orders/[id]/items/[itemId]/measurement/route.ts:88 → Measurement → OrderItem | the client and handler locations, then each store boundary | exact |
| `POST /api/orders/{id}/installments` | feature endpoint | no static caller found → POST /api/orders/{id}/installments → app/api/orders/[id]/installments/route.ts:126 → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `POST /api/orders/{id}/payments` | feature endpoint | components/orders/record-payment-dialog.tsx:83 → POST /api/orders/{id}/payments → app/api/orders/[id]/payments/route.ts:41 → BusinessSettings → Order → OrderHistory → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `PATCH /api/orders/{id}/items/{itemId}` | feature endpoint | components/orders/order-item-edit.tsx:129 → PATCH /api/orders/{id}/items/{itemId} → app/api/orders/[id]/items/[itemId]/route.ts:50 → Alert → AuditLog → BusinessSettings → ClothInventory → Order → OrderHistory → OrderItem → POItem → PaymentInstallment → PurchaseOrder → StockMovement → User | the client and handler locations, then each store boundary | exact |
| `PATCH /api/orders/{id}/status` | feature endpoint | components/orders/order-actions.tsx:191 → PATCH /api/orders/{id}/status → app/api/orders/[id]/status/route.ts:61 → AccessoryInventory → AccessoryStockMovement → ClothInventory → Order → OrderHistory → OrderItem → StockMovement | the client and handler locations, then each store boundary | exact |
| `POST /api/orders/{id}/tailor-notes` | feature endpoint | components/orders/order-item-detail-dialog.tsx:337 → POST /api/orders/{id}/tailor-notes → app/api/orders/[id]/tailor-notes/route.ts:24 → Order → OrderHistory | the client and handler locations, then each store boundary | exact |
| `PATCH /api/orders/{id}/items/{itemId}/status` | feature endpoint | components/orders/item-status-control.tsx:73 → components/orders/order-item-detail-dialog.tsx:311 → components/orders/tailor-kanban.tsx:326 → PATCH /api/orders/{id}/items/{itemId}/status → app/api/orders/[id]/items/[itemId]/status/route.ts:45 → Order → OrderHistory → OrderItem | the client and handler locations, then each store boundary | exact |
| `GET /api/orders/{id}/installments` | feature endpoint | components/payment-installments.tsx:51 → GET /api/orders/{id}/installments → app/api/orders/[id]/installments/route.ts:35 → Order | the client and handler locations, then each store boundary | exact |
| `POST /api/orders` | feature endpoint | app/(dashboard)/orders/new/page.tsx:615 → POST /api/orders → app/api/orders/route.ts:335 → AccessoryInventory → AccessoryStockMovement → Alert → AuditLog → BusinessSettings → ClothInventory → Customer → CustomerEnquiry → GarmentPattern → Measurement → Order → POItem → PurchaseOrder → StockMovement → User | the client and handler locations, then each store boundary | exact |
| `PATCH /api/orders/{id}` | feature endpoint | components/orders/order-actions.tsx:216 → components/orders/order-actions.tsx:253 → PATCH /api/orders/{id} → app/api/orders/[id]/route.ts:103 → BusinessSettings → Order → OrderHistory → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `POST /api/orders/{id}/split` | feature endpoint | components/orders/split-order-dialog.tsx:129 → POST /api/orders/{id}/split → app/api/orders/[id]/split/route.ts:89 → AccessoryStockMovement → BusinessSettings → Order → OrderHistory → OrderItem → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns/{id}/accessories` | outbound request | components/orders/order-item-detail-dialog.tsx:272 → GET /api/garment-patterns/{id}/accessories → app/api/garment-patterns/[id]/accessories/route.ts:22 → GarmentAccessory → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `PATCH /api/customers/{id}/measurements/{measurementId}` | outbound request | no static caller found → PATCH /api/customers/{id}/measurements/{measurementId} → app/api/customers/[id]/measurements/[measurementId]/route.ts:121 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `PATCH /api/installments/{id}` | outbound request | components/payment-installments.tsx:69 → PATCH /api/installments/{id} → app/api/installments/[id]/route.ts:122 → BusinessSettings → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `GET /api/users` | outbound request | no static caller found → GET /api/users → app/api/users/route.ts:40 → User | the client and handler locations, then each store boundary | exact |
| `POST /api/whatsapp/send` | outbound request | no static caller found → POST /api/whatsapp/send → app/api/whatsapp/send/route.ts:32 → Customer → Order | the client and handler locations, then each store boundary | exact |
| `POST /api/production/assign` | outbound request | no static caller found → POST /api/production/assign → app/api/production/assign/route.ts:34 → AuditLog → OrderHistory → OrderItem → User | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/cloth` | outbound request | app/(dashboard)/orders/new/page.tsx:243 → app/(dashboard)/orders/page.tsx:148 → components/orders/order-item-edit.tsx:89 → GET /api/inventory/cloth → app/api/inventory/cloth/route.ts:52 → ClothInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | app/(dashboard)/orders/new/page.tsx:207 → components/command-palette.tsx:116 → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/design-uploads` | outbound request | components/orders/order-item-detail-dialog.tsx:260 → GET /api/design-uploads → app/api/design-uploads/route.ts:71 → DesignUpload → OrderItem | the client and handler locations, then each store boundary | exact |
| `DELETE /api/design-uploads/{id}` | outbound request | components/orders/order-item-detail-dialog.tsx:401 → DELETE /api/design-uploads/{id} → app/api/design-uploads/[id]/route.ts:108 → DesignUpload | the client and handler locations, then each store boundary | exact |
| `POST /api/design-uploads` | outbound request | components/orders/order-item-detail-dialog.tsx:370 → POST /api/design-uploads → app/api/design-uploads/route.ts:125 → DesignUpload → OrderItem | the client and handler locations, then each store boundary | exact |
| `GET /api/design-uploads/{id}` | outbound request | components/orders/order-item-detail-dialog.tsx:1023 → GET /api/design-uploads/{id} → app/api/design-uploads/[id]/route.ts:45 → DesignUpload | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}/measurements` | outbound request | components/orders/add-order-item-measurement-dialog.tsx:171 → GET /api/customers/{id}/measurements → app/api/customers/[id]/measurements/route.ts:56 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/accessories` | outbound request | app/(dashboard)/orders/new/page.tsx:261 → GET /api/inventory/accessories → app/api/inventory/accessories/route.ts:41 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns` | outbound request | app/(dashboard)/orders/new/page.tsx:225 → GET /api/garment-patterns → app/api/garment-patterns/route.ts:52 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `POST /api/customers` | outbound request | components/orders/customer-selector.tsx:110 → POST /api/customers → app/api/customers/route.ts:151 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}` | outbound request | components/orders/customer-selector.tsx:335 → GET /api/customers/{id} → app/api/customers/[id]/route.ts:44 → Customer | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
