<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: public

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("public"))
    m1["API"]
      m2["POST /api/public/track-request"]
      m3["POST /api/public/enquiries"]
    m4["Code: router"]
      m5["app/api/public/enquiries/route.ts"]
      m6["app/api/public/track-request/route.ts"]
    m7["Code: service"]
      m8["lib/settings.ts"]
    m9["Code: model"]
      m10["prisma/migrations/0_init/migration.sql"]
      m11["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m12["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m13["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m14["prisma/migrations/20260912120000_customer_enquiry/migration.sql"]
      m15["prisma/migrations/20260912130000_enquiry_kind/migration.sql"]
      m16["prisma/schema.prisma"]
      m17["scripts/fix-ownership.sql"]
    m18["Code: frontend"]
      m19["components/public/enquiry-form.tsx"]
    m20["Stores"]
      m21["BusinessSettings (PostgreSQL table)"]
      m22["Order (PostgreSQL table)"]
      m23["CustomerEnquiry (PostgreSQL table)"]
    m24["Gaps"]
      m25["API_HANDLER_WITHOUT_STATIC_CALLER app/api/public/track-request/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/public/track-request` | app/api/public/track-request/route.ts:72 | none found | BusinessSettings, Order | exact |
| POST | `/api/public/enquiries` | app/api/public/enquiries/route.ts:85 | components/public/enquiry-form.tsx:65 | BusinessSettings, CustomerEnquiry | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/public/enquiries/route.ts | router |
| app/api/public/track-request/route.ts | router |
| components/public/enquiry-form.tsx | frontend |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/migrations/20260912120000_customer_enquiry/migration.sql | model |
| prisma/migrations/20260912130000_enquiry_kind/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/public/track-request/route.ts | No static frontend caller was found for POST /api/public/track-request. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query public`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/public/track-request` | feature endpoint | no static caller found → POST /api/public/track-request → app/api/public/track-request/route.ts:72 → BusinessSettings → Order | the client and handler locations, then each store boundary | exact |
| `POST /api/public/enquiries` | feature endpoint | components/public/enquiry-form.tsx:65 → POST /api/public/enquiries → app/api/public/enquiries/route.ts:85 → BusinessSettings → CustomerEnquiry | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
