<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: login

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("login"))
    m1["Pages"]
      m2["/login"]
    m3["Code: service"]
      m4["lib/settings.ts"]
    m5["Code: model"]
      m6["prisma/migrations/0_init/migration.sql"]
      m7["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m8["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m9["prisma/schema.prisma"]
    m10["Code: frontend"]
      m11["app/login/page.tsx"]
    m12["Stores"]
      m13["BusinessSettings (PostgreSQL table)"]
```

## Endpoints

None found.

## Pages

| Route | File |
|---|---|
| `/login` | app/login/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/login/page.tsx | frontend |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query login`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

No request path was found for this group.

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
