<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: suppliers

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("suppliers"))
    m1["API"]
      m2["GET /api/suppliers"]
    m3["Code: router"]
      m4["app/api/suppliers/route.ts"]
    m5["Code: model"]
      m6["prisma/migrations/0_init/migration.sql"]
      m7["prisma/schema.prisma"]
      m8["scripts/fix-ownership.sql"]
    m9["Code: frontend"]
      m10["components/dashboard/create-po-dialog.tsx"]
    m11["Stores"]
      m12["Supplier (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/suppliers` | app/api/suppliers/route.ts:23 | app/(dashboard)/purchase-orders/new/page.tsx:99, components/dashboard/create-po-dialog.tsx:97 | Supplier | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/suppliers/route.ts | router |
| components/dashboard/create-po-dialog.tsx | frontend |
| prisma/migrations/0_init/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query suppliers`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/suppliers` | feature endpoint | app/(dashboard)/purchase-orders/new/page.tsx:99 → components/dashboard/create-po-dialog.tsx:97 → GET /api/suppliers → app/api/suppliers/route.ts:23 → Supplier | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
