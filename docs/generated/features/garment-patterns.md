<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: garment-patterns

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("garment-patterns"))
    m1["API"]
      m2["POST /api/garment-patterns"]
      m3["GET /api/garment-patterns/#123;id#125;"]
      m4["PATCH /api/garment-patterns/#123;id#125;"]
      m5["GET /api/garment-patterns"]
      m6["GET /api/garment-patterns/#123;id#125;/accessories"]
      m7["DELETE /api/garment-patterns/#123;id#125;"]
    m8["Code: router"]
      m9["app/api/garment-patterns/#91;id#93;/accessories/route.ts"]
      m10["app/api/garment-patterns/#91;id#93;/route.ts"]
      m11["app/api/garment-patterns/route.ts"]
    m12["Code: model"]
      m13["prisma/migrations/0_init/migration.sql"]
      m14["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m15["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m16["prisma/schema.prisma"]
      m17["scripts/fix-ownership.sql"]
    m18["Code: frontend"]
      m19["components/orders/order-item-detail-dialog.tsx"]
    m20["Stores"]
      m21["GarmentPattern (PostgreSQL table)"]
      m22["GarmentAccessory (PostgreSQL table)"]
      m23["OrderItem (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/garment-patterns` | app/api/garment-patterns/route.ts:88 | app/(dashboard)/garment-types/new/page.tsx:90 | GarmentPattern | exact |
| GET | `/api/garment-patterns/{id}` | app/api/garment-patterns/[id]/route.ts:53 | app/(dashboard)/garment-types/[id]/edit/page.tsx:96, app/(dashboard)/garment-types/[id]/page.tsx:82 | GarmentPattern | exact |
| PATCH | `/api/garment-patterns/{id}` | app/api/garment-patterns/[id]/route.ts:100 | app/(dashboard)/garment-types/[id]/edit/page.tsx:138 | GarmentAccessory, GarmentPattern | exact |
| GET | `/api/garment-patterns` | app/api/garment-patterns/route.ts:52 | app/(dashboard)/garment-types/page.tsx:67, app/(dashboard)/orders/new/page.tsx:225 | GarmentPattern | exact |
| GET | `/api/garment-patterns/{id}/accessories` | app/api/garment-patterns/[id]/accessories/route.ts:22 | components/orders/order-item-detail-dialog.tsx:272 | GarmentAccessory, GarmentPattern | exact |
| DELETE | `/api/garment-patterns/{id}` | app/api/garment-patterns/[id]/route.ts:183 | app/(dashboard)/garment-types/[id]/page.tsx:108 | GarmentPattern, OrderItem | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/garment-patterns/[id]/accessories/route.ts | router |
| app/api/garment-patterns/[id]/route.ts | router |
| app/api/garment-patterns/route.ts | router |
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

Start with `repolens analyze --query garment-patterns`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/garment-patterns` | feature endpoint | app/(dashboard)/garment-types/new/page.tsx:90 → POST /api/garment-patterns → app/api/garment-patterns/route.ts:88 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns/{id}` | feature endpoint | app/(dashboard)/garment-types/[id]/edit/page.tsx:96 → app/(dashboard)/garment-types/[id]/page.tsx:82 → GET /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:53 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `PATCH /api/garment-patterns/{id}` | feature endpoint | app/(dashboard)/garment-types/[id]/edit/page.tsx:138 → PATCH /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:100 → GarmentAccessory → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns` | feature endpoint | app/(dashboard)/garment-types/page.tsx:67 → app/(dashboard)/orders/new/page.tsx:225 → GET /api/garment-patterns → app/api/garment-patterns/route.ts:52 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns/{id}/accessories` | feature endpoint | components/orders/order-item-detail-dialog.tsx:272 → GET /api/garment-patterns/{id}/accessories → app/api/garment-patterns/[id]/accessories/route.ts:22 → GarmentAccessory → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `DELETE /api/garment-patterns/{id}` | feature endpoint | app/(dashboard)/garment-types/[id]/page.tsx:108 → DELETE /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:183 → GarmentPattern → OrderItem | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
