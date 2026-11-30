<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: installments

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("installments"))
    m1["API"]
      m2["PATCH /api/installments/#123;id#125;"]
      m3["DELETE /api/installments/#123;id#125;"]
      m4["GET /api/installments/#123;id#125;"]
    m5["Code: router"]
      m6["app/api/installments/#91;id#93;/route.ts"]
    m7["Code: service"]
      m8["lib/authz.ts"]
      m9["lib/order-finance.ts"]
      m10["lib/settings.ts"]
    m11["Code: model"]
      m12["prisma/migrations/0_init/migration.sql"]
      m13["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m14["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m15["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m16["prisma/schema.prisma"]
      m17["scripts/fix-ownership.sql"]
    m18["Code: frontend"]
      m19["components/payment-installments.tsx"]
    m20["Stores"]
      m21["Order (PostgreSQL table)"]
      m22["BusinessSettings (PostgreSQL table)"]
      m23["PaymentInstallment (PostgreSQL table)"]
    m24["Gaps"]
      m25["API_HANDLER_WITHOUT_STATIC_CALLER app/api/installments/#91;id#93;/route.ts"]
      m26["API_HANDLER_WITHOUT_STATIC_CALLER app/api/installments/#91;id#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| PATCH | `/api/installments/{id}` | app/api/installments/[id]/route.ts:122 | components/payment-installments.tsx:69 | BusinessSettings, Order, PaymentInstallment | exact |
| DELETE | `/api/installments/{id}` | app/api/installments/[id]/route.ts:237 | none found | Order, PaymentInstallment | exact |
| GET | `/api/installments/{id}` | app/api/installments/[id]/route.ts:63 | none found | Order, PaymentInstallment | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/installments/[id]/route.ts | router |
| components/payment-installments.tsx | frontend |
| lib/authz.ts | service |
| lib/order-finance.ts | service |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/installments/[id]/route.ts | No static frontend caller was found for DELETE /api/installments/{dynamic}. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/installments/[id]/route.ts | No static frontend caller was found for GET /api/installments/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query installments`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `PATCH /api/installments/{id}` | feature endpoint | components/payment-installments.tsx:69 → PATCH /api/installments/{id} → app/api/installments/[id]/route.ts:122 → BusinessSettings → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `DELETE /api/installments/{id}` | feature endpoint | no static caller found → DELETE /api/installments/{id} → app/api/installments/[id]/route.ts:237 → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |
| `GET /api/installments/{id}` | feature endpoint | no static caller found → GET /api/installments/{id} → app/api/installments/[id]/route.ts:63 → Order → PaymentInstallment | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
