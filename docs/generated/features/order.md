<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: order

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("order"))
    m1["Pages"]
      m2["/order"]
    m3["Code: service"]
      m4["lib/settings.ts"]
    m5["Code: model"]
      m6["prisma/migrations/0_init/migration.sql"]
      m7["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m8["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m9["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m10["prisma/schema.prisma"]
      m11["scripts/fix-ownership.sql"]
    m12["Code: frontend"]
      m13["app/order/page.tsx"]
    m14["Stores"]
      m15["BusinessSettings (PostgreSQL table)"]
      m16["GarmentPattern (PostgreSQL table)"]
```

## Endpoints

None found.

## Pages

| Route | File |
|---|---|
| `/order` | app/order/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/order/page.tsx | frontend |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `POST /api/public/enquiries`

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query order`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/public/enquiries` | outbound request | no static caller found → POST /api/public/enquiries → app/api/public/enquiries/route.ts:85 → BusinessSettings → CustomerEnquiry | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
