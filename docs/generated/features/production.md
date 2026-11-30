<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: production

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("production"))
    m1["Pages"]
      m2["/production/tailors"]
      m3["/production"]
    m4["API"]
      m5["GET /api/production/workload"]
      m6["POST /api/production/assign"]
    m7["Code: router"]
      m8["app/api/production/assign/route.ts"]
      m9["app/api/production/workload/route.ts"]
    m10["Code: service"]
      m11["app/api/production/_lib/workload.ts"]
      m12["lib/audit.ts"]
      m13["lib/settings.ts"]
    m14["Code: model"]
      m15["prisma/migrations/0_init/migration.sql"]
      m16["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m17["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m18["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m19["prisma/schema.prisma"]
      m20["scripts/fix-ownership.sql"]
    m21["Code: frontend"]
      m22["app/(dashboard)/production/page.tsx"]
      m23["app/(dashboard)/production/tailors/page.tsx"]
      m24["components/production/assign.ts"]
    m25["Stores"]
      m26["User (PostgreSQL table)"]
      m27["OrderHistory (PostgreSQL table)"]
      m28["OrderItem (PostgreSQL table)"]
      m29["BusinessSettings (PostgreSQL table)"]
      m30["AuditLog (PostgreSQL table)"]
    m31["Gaps"]
      m32["API_HANDLER_WITHOUT_STATIC_CALLER app/api/production/workload/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/production/workload` | app/api/production/workload/route.ts:27 | none found | BusinessSettings, OrderHistory, OrderItem, User | exact |
| POST | `/api/production/assign` | app/api/production/assign/route.ts:34 | components/production/assign.ts:12 | AuditLog, OrderHistory, OrderItem, User | exact |

## Pages

| Route | File |
|---|---|
| `/production/tailors` | app/(dashboard)/production/tailors/page.tsx |
| `/production` | app/(dashboard)/production/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/production/page.tsx | frontend |
| app/(dashboard)/production/tailors/page.tsx | frontend |
| app/api/production/_lib/workload.ts | service |
| app/api/production/assign/route.ts | router |
| app/api/production/workload/route.ts | router |
| components/production/assign.ts | frontend |
| lib/audit.ts | service |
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
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/production/workload/route.ts | No static frontend caller was found for GET /api/production/workload. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query production`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/production/workload` | feature endpoint | no static caller found → GET /api/production/workload → app/api/production/workload/route.ts:27 → BusinessSettings → OrderHistory → OrderItem → User | the client and handler locations, then each store boundary | exact |
| `POST /api/production/assign` | feature endpoint | components/production/assign.ts:12 → POST /api/production/assign → app/api/production/assign/route.ts:34 → AuditLog → OrderHistory → OrderItem → User | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
