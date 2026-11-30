<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: users

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("users"))
    m1["API"]
      m2["GET /api/users"]
    m3["Code: router"]
      m4["app/api/users/route.ts"]
    m5["Code: model"]
      m6["prisma/migrations/0_init/migration.sql"]
      m7["prisma/schema.prisma"]
      m8["scripts/fix-ownership.sql"]
    m9["Code: frontend"]
      m10["components/orders/assign-tailor-dialog.tsx"]
    m11["Stores"]
      m12["User (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/users` | app/api/users/route.ts:40 | components/orders/assign-tailor-dialog.tsx:74 | User | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/users/route.ts | router |
| components/orders/assign-tailor-dialog.tsx | frontend |
| prisma/migrations/0_init/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query users`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/users` | feature endpoint | components/orders/assign-tailor-dialog.tsx:74 → GET /api/users → app/api/users/route.ts:40 → User | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
