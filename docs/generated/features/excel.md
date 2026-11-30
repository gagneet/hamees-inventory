<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: excel

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("excel"))
    m1["API"]
      m2["POST /api/excel/submit-order"]
      m3["GET /api/excel/submit-order"]
    m4["Code: router"]
      m5["app/api/excel/submit-order/route.ts"]
    m6["Code: service"]
      m7["lib/phone-lookup.ts"]
      m8["lib/settings.ts"]
      m9["lib/stock.ts"]
    m10["Code: model"]
      m11["prisma/migrations/0_init/migration.sql"]
      m12["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m13["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m14["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m15["prisma/schema.prisma"]
      m16["scripts/fix-ownership.sql"]
    m17["Stores"]
      m18["Customer (PostgreSQL table)"]
      m19["User (PostgreSQL table)"]
      m20["GarmentPattern (PostgreSQL table)"]
      m21["ClothInventory (PostgreSQL table)"]
      m22["BusinessSettings (PostgreSQL table)"]
      m23["Measurement (PostgreSQL table)"]
      m24["Order (PostgreSQL table)"]
      m25["StockMovement (PostgreSQL table)"]
    m26["Gaps"]
      m27["API_HANDLER_WITHOUT_STATIC_CALLER app/api/excel/submit-order/route.ts"]
      m28["API_HANDLER_WITHOUT_STATIC_CALLER app/api/excel/submit-order/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/excel/submit-order` | app/api/excel/submit-order/route.ts:125 | none found | BusinessSettings, ClothInventory, Customer, GarmentPattern, Measurement, Order, StockMovement, User | exact |
| GET | `/api/excel/submit-order` | app/api/excel/submit-order/route.ts:410 | none found | ClothInventory, GarmentPattern | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/excel/submit-order/route.ts | router |
| lib/phone-lookup.ts | service |
| lib/settings.ts | service |
| lib/stock.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/excel/submit-order/route.ts | No static frontend caller was found for GET /api/excel/submit-order. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/excel/submit-order/route.ts | No static frontend caller was found for POST /api/excel/submit-order. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query excel`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/excel/submit-order` | feature endpoint | no static caller found → POST /api/excel/submit-order → app/api/excel/submit-order/route.ts:125 → BusinessSettings → ClothInventory → Customer → GarmentPattern → Measurement → Order → StockMovement → User | the client and handler locations, then each store boundary | exact |
| `GET /api/excel/submit-order` | feature endpoint | no static caller found → GET /api/excel/submit-order → app/api/excel/submit-order/route.ts:410 → ClothInventory → GarmentPattern | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
