<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: expenses

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("expenses"))
    m1["Pages"]
      m2["/expenses"]
    m3["API"]
      m4["DELETE /api/expenses/#123;id#125;"]
      m5["POST /api/expenses"]
      m6["PATCH /api/expenses/#123;id#125;"]
      m7["GET /api/expenses/#123;id#125;"]
      m8["GET /api/expenses"]
    m9["Code: router"]
      m10["app/api/expenses/#91;id#93;/route.ts"]
      m11["app/api/expenses/route.ts"]
    m12["Code: service"]
      m13["lib/settings.ts"]
    m14["Code: model"]
      m15["prisma/migrations/0_init/migration.sql"]
      m16["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m17["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m18["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m19["prisma/schema.prisma"]
      m20["scripts/fix-ownership.sql"]
    m21["Code: frontend"]
      m22["app/(dashboard)/expenses/page.tsx"]
    m23["Stores"]
      m24["Expense (PostgreSQL table)"]
      m25["StockMovement (PostgreSQL table)"]
      m26["BusinessSettings (PostgreSQL table)"]
      m27["Order (PostgreSQL table)"]
    m28["Gaps"]
      m29["API_HANDLER_WITHOUT_STATIC_CALLER app/api/expenses/#91;id#93;/route.ts"]
      m30["API_HANDLER_WITHOUT_STATIC_CALLER app/api/expenses/route.ts"]
      m31["DYNAMIC_HTTP_REQUEST app/(dashboard)/expenses/page.tsx:211"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| DELETE | `/api/expenses/{id}` | app/api/expenses/[id]/route.ts:162 | app/(dashboard)/expenses/page.tsx:311 | Expense | exact |
| POST | `/api/expenses` | app/api/expenses/route.ts:345 | app/(dashboard)/expenses/page.tsx:238 | Expense | exact |
| PATCH | `/api/expenses/{id}` | app/api/expenses/[id]/route.ts:83 | app/(dashboard)/expenses/page.tsx:281 | Expense | exact |
| GET | `/api/expenses/{id}` | app/api/expenses/[id]/route.ts:36 | none found | Expense | exact |
| GET | `/api/expenses` | app/api/expenses/route.ts:120 | none found | BusinessSettings, Expense, Order, StockMovement | exact |

## Pages

| Route | File |
|---|---|
| `/expenses` | app/(dashboard)/expenses/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/expenses/page.tsx | frontend |
| app/api/expenses/[id]/route.ts | router |
| app/api/expenses/route.ts | router |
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
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/expenses/[id]/route.ts | No static frontend caller was found for GET /api/expenses/{dynamic}. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/expenses/route.ts | No static frontend caller was found for GET /api/expenses. |
| DYNAMIC_HTTP_REQUEST | info | app/(dashboard)/expenses/page.tsx:211 | HTTP URL or method requires runtime values. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query expenses`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `DELETE /api/expenses/{id}` | feature endpoint | app/(dashboard)/expenses/page.tsx:311 → DELETE /api/expenses/{id} → app/api/expenses/[id]/route.ts:162 → Expense | the client and handler locations, then each store boundary | exact |
| `POST /api/expenses` | feature endpoint | app/(dashboard)/expenses/page.tsx:238 → POST /api/expenses → app/api/expenses/route.ts:345 → Expense | the client and handler locations, then each store boundary | exact |
| `PATCH /api/expenses/{id}` | feature endpoint | app/(dashboard)/expenses/page.tsx:281 → PATCH /api/expenses/{id} → app/api/expenses/[id]/route.ts:83 → Expense | the client and handler locations, then each store boundary | exact |
| `GET /api/expenses/{id}` | feature endpoint | no static caller found → GET /api/expenses/{id} → app/api/expenses/[id]/route.ts:36 → Expense | the client and handler locations, then each store boundary | exact |
| `GET /api/expenses` | feature endpoint | no static caller found → GET /api/expenses → app/api/expenses/route.ts:120 → BusinessSettings → Expense → Order → StockMovement | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
