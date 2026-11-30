<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: track

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("track"))
    m1["Pages"]
      m2["/track/#123;token#125;"]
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
      m13["app/track/#91;token#93;/page.tsx"]
    m14["Stores"]
      m15["BusinessSettings (PostgreSQL table)"]
      m16["Order (PostgreSQL table)"]
```

## Endpoints

None found.

## Pages

| Route | File |
|---|---|
| `/track/{token}` | app/track/[token]/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/track/[token]/page.tsx | frontend |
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

Start with `repolens analyze --query track`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

No request path was found for this group.

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
