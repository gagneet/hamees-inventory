<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: dashboard

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("dashboard"))
    m1["Pages"]
      m2["/dashboard"]
    m3["API"]
      m4["GET /api/dashboard/enhanced-stats"]
    m5["Code: router"]
      m6["app/api/dashboard/enhanced-stats/route.ts"]
    m7["Code: service"]
      m8["app/api/dashboard/enhanced-stats/sections.ts"]
      m9["app/api/production/_lib/workload.ts"]
      m10["lib/audit.ts"]
      m11["lib/generate-alerts.ts"]
      m12["lib/purchase-order-items.ts"]
      m13["lib/reorder.ts"]
      m14["lib/settings.ts"]
    m15["Code: model"]
      m16["prisma/migrations/0_init/migration.sql"]
      m17["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m18["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m19["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m20["prisma/schema.prisma"]
      m21["scripts/fix-ownership.sql"]
    m22["Code: frontend"]
      m23["app/(dashboard)/dashboard/page.tsx"]
      m24["components/dashboard/dashboard-client.tsx"]
    m25["Stores"]
      m26["OrderItem (PostgreSQL table)"]
      m27["User (PostgreSQL table)"]
      m28["PurchaseOrder (PostgreSQL table)"]
      m29["ClothInventory (PostgreSQL table)"]
      m30["Alert (PostgreSQL table)"]
      m31["AuditLog (PostgreSQL table)"]
      m32["AccessoryInventory (PostgreSQL table)"]
      m33["Order (PostgreSQL table)"]
      m34["POItem (PostgreSQL table)"]
      m35["OrderHistory (PostgreSQL table)"]
      m36["Expense (PostgreSQL table)"]
      m37["PaymentInstallment (PostgreSQL table)"]
      m38["Customer (PostgreSQL table)"]
      m39["StockMovement (PostgreSQL table)"]
      m40["BusinessSettings (PostgreSQL table)"]
      m41["SupplierPrice (PostgreSQL table)"]
      m42["GarmentPattern (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/dashboard/enhanced-stats` | app/api/dashboard/enhanced-stats/route.ts:57 | components/dashboard/dashboard-client.tsx:37 | AccessoryInventory, Alert, AuditLog, BusinessSettings, ClothInventory, Customer, Expense, GarmentPattern, Order, OrderHistory, OrderItem, POItem, PaymentInstallment, PurchaseOrder, StockMovement, SupplierPrice, User | exact |

## Pages

| Route | File |
|---|---|
| `/dashboard` | app/(dashboard)/dashboard/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/dashboard/page.tsx | frontend |
| app/api/dashboard/enhanced-stats/route.ts | router |
| app/api/dashboard/enhanced-stats/sections.ts | service |
| app/api/production/_lib/workload.ts | service |
| components/dashboard/dashboard-client.tsx | frontend |
| lib/audit.ts | service |
| lib/generate-alerts.ts | service |
| lib/purchase-order-items.ts | service |
| lib/reorder.ts | service |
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

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query dashboard`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/dashboard/enhanced-stats` | feature endpoint | components/dashboard/dashboard-client.tsx:37 → GET /api/dashboard/enhanced-stats → app/api/dashboard/enhanced-stats/route.ts:57 → AccessoryInventory → Alert → AuditLog → BusinessSettings → ClothInventory → Customer → Expense → GarmentPattern → Order → OrderHistory → OrderItem → POItem → PaymentInstallment → PurchaseOrder → StockMovement → SupplierPrice → User | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
