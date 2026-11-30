<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: reports

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("reports"))
    m1["Pages"]
      m2["/reports/financial"]
      m3["/reports/customers"]
      m4["/reports/expenses"]
      m5["/reports/production"]
      m6["/reports"]
    m7["API"]
      m8["GET /api/reports/production"]
      m9["GET /api/reports/expenses"]
      m10["GET /api/reports/financial"]
      m11["GET /api/reports/customers"]
    m12["Code: router"]
      m13["app/api/reports/customers/route.ts"]
      m14["app/api/reports/expenses/route.ts"]
      m15["app/api/reports/financial/route.ts"]
      m16["app/api/reports/production/route.ts"]
    m17["Code: service"]
      m18["app/api/reports/production/_lib/report.ts"]
      m19["lib/settings.ts"]
    m20["Code: model"]
      m21["prisma/migrations/0_init/migration.sql"]
      m22["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m23["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m24["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m25["prisma/schema.prisma"]
      m26["scripts/fix-ownership.sql"]
    m27["Code: frontend"]
      m28["app/(dashboard)/reports/customers/page.tsx"]
      m29["app/(dashboard)/reports/expenses/page.tsx"]
      m30["app/(dashboard)/reports/financial/page.tsx"]
      m31["app/(dashboard)/reports/page.tsx"]
      m32["app/(dashboard)/reports/production/page.tsx"]
      m33["components/production/production-report.tsx"]
    m34["Stores"]
      m35["BusinessSettings (PostgreSQL table)"]
      m36["OrderHistory (PostgreSQL table)"]
      m37["Order (PostgreSQL table)"]
      m38["OrderItem (PostgreSQL table)"]
      m39["User (PostgreSQL table)"]
      m40["Expense (PostgreSQL table)"]
      m41["ClothInventory (PostgreSQL table)"]
      m42["PaymentInstallment (PostgreSQL table)"]
      m43["Customer (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/reports/production` | app/api/reports/production/route.ts:28 | components/production/production-report.tsx:69 | Order, OrderHistory, OrderItem, User | exact |
| GET | `/api/reports/expenses` | app/api/reports/expenses/route.ts:23 | app/(dashboard)/reports/expenses/page.tsx:65 | Expense | exact |
| GET | `/api/reports/financial` | app/api/reports/financial/route.ts:60 | app/(dashboard)/reports/financial/page.tsx:56 | ClothInventory, Expense, Order, PaymentInstallment | exact |
| GET | `/api/reports/customers` | app/api/reports/customers/route.ts:36 | app/(dashboard)/reports/customers/page.tsx:101 | Customer | exact |

## Pages

| Route | File |
|---|---|
| `/reports/financial` | app/(dashboard)/reports/financial/page.tsx |
| `/reports/customers` | app/(dashboard)/reports/customers/page.tsx |
| `/reports/expenses` | app/(dashboard)/reports/expenses/page.tsx |
| `/reports/production` | app/(dashboard)/reports/production/page.tsx |
| `/reports` | app/(dashboard)/reports/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/reports/customers/page.tsx | frontend |
| app/(dashboard)/reports/expenses/page.tsx | frontend |
| app/(dashboard)/reports/financial/page.tsx | frontend |
| app/(dashboard)/reports/page.tsx | frontend |
| app/(dashboard)/reports/production/page.tsx | frontend |
| app/api/reports/customers/route.ts | router |
| app/api/reports/expenses/route.ts | router |
| app/api/reports/financial/route.ts | router |
| app/api/reports/production/_lib/report.ts | service |
| app/api/reports/production/route.ts | router |
| components/production/production-report.tsx | frontend |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query reports`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/reports/production` | feature endpoint | components/production/production-report.tsx:69 → GET /api/reports/production → app/api/reports/production/route.ts:28 → Order → OrderHistory → OrderItem → User | the client and handler locations, then each store boundary | exact |
| `GET /api/reports/expenses` | feature endpoint | app/(dashboard)/reports/expenses/page.tsx:65 → GET /api/reports/expenses → app/api/reports/expenses/route.ts:23 → Expense | the client and handler locations, then each store boundary | exact |
| `GET /api/reports/financial` | feature endpoint | app/(dashboard)/reports/financial/page.tsx:56 → GET /api/reports/financial → app/api/reports/financial/route.ts:60 → ClothInventory → Expense → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `GET /api/reports/customers` | feature endpoint | app/(dashboard)/reports/customers/page.tsx:101 → GET /api/reports/customers → app/api/reports/customers/route.ts:36 → Customer | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
