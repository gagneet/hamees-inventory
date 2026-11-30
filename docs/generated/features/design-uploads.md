<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: design-uploads

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("design-uploads"))
    m1["API"]
      m2["POST /api/design-uploads"]
      m3["DELETE /api/design-uploads/#123;id#125;"]
      m4["GET /api/design-uploads/#123;id#125;"]
      m5["GET /api/design-uploads"]
    m6["Code: router"]
      m7["app/api/design-uploads/#91;id#93;/route.ts"]
      m8["app/api/design-uploads/route.ts"]
    m9["Code: model"]
      m10["prisma/migrations/0_init/migration.sql"]
      m11["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m12["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m13["prisma/schema.prisma"]
      m14["scripts/fix-ownership.sql"]
    m15["Code: frontend"]
      m16["components/orders/order-item-detail-dialog.tsx"]
    m17["Stores"]
      m18["OrderItem (PostgreSQL table)"]
      m19["DesignUpload (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/design-uploads` | app/api/design-uploads/route.ts:125 | components/orders/order-item-detail-dialog.tsx:370 | DesignUpload, OrderItem | exact |
| DELETE | `/api/design-uploads/{id}` | app/api/design-uploads/[id]/route.ts:108 | components/orders/order-item-detail-dialog.tsx:401 | DesignUpload | exact |
| GET | `/api/design-uploads/{id}` | app/api/design-uploads/[id]/route.ts:45 | components/orders/order-item-detail-dialog.tsx:1023 | DesignUpload | exact |
| GET | `/api/design-uploads` | app/api/design-uploads/route.ts:71 | components/orders/order-item-detail-dialog.tsx:260 | DesignUpload, OrderItem | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/design-uploads/[id]/route.ts | router |
| app/api/design-uploads/route.ts | router |
| components/orders/order-item-detail-dialog.tsx | frontend |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query design-uploads`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/design-uploads` | feature endpoint | components/orders/order-item-detail-dialog.tsx:370 → POST /api/design-uploads → app/api/design-uploads/route.ts:125 → DesignUpload → OrderItem | the client and handler locations, then each store boundary | exact |
| `DELETE /api/design-uploads/{id}` | feature endpoint | components/orders/order-item-detail-dialog.tsx:401 → DELETE /api/design-uploads/{id} → app/api/design-uploads/[id]/route.ts:108 → DesignUpload | the client and handler locations, then each store boundary | exact |
| `GET /api/design-uploads/{id}` | feature endpoint | components/orders/order-item-detail-dialog.tsx:1023 → GET /api/design-uploads/{id} → app/api/design-uploads/[id]/route.ts:45 → DesignUpload | the client and handler locations, then each store boundary | exact |
| `GET /api/design-uploads` | feature endpoint | components/orders/order-item-detail-dialog.tsx:260 → GET /api/design-uploads → app/api/design-uploads/route.ts:71 → DesignUpload → OrderItem | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
