<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: barcode

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("barcode"))
    m1["API"]
      m2["POST /api/barcode/generate"]
      m3["POST /api/barcode/label"]
      m4["GET /api/barcode/generate"]
    m5["Code: router"]
      m6["app/api/barcode/generate/route.ts"]
      m7["app/api/barcode/label/route.ts"]
    m8["Code: service"]
      m9["lib/settings.ts"]
    m10["Code: model"]
      m11["prisma/migrations/0_init/migration.sql"]
      m12["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m13["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m14["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m15["prisma/schema.prisma"]
      m16["scripts/fix-ownership.sql"]
    m17["Stores"]
      m18["BusinessSettings (PostgreSQL table)"]
      m19["ClothInventory (PostgreSQL table)"]
      m20["AccessoryInventory (PostgreSQL table)"]
    m21["Gaps"]
      m22["API_HANDLER_WITHOUT_STATIC_CALLER app/api/barcode/generate/route.ts"]
      m23["API_HANDLER_WITHOUT_STATIC_CALLER app/api/barcode/generate/route.ts"]
      m24["API_HANDLER_WITHOUT_STATIC_CALLER app/api/barcode/label/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/barcode/generate` | app/api/barcode/generate/route.ts:25 | none found |  | exact |
| POST | `/api/barcode/label` | app/api/barcode/label/route.ts:30 | none found | AccessoryInventory, BusinessSettings, ClothInventory | exact |
| GET | `/api/barcode/generate` | app/api/barcode/generate/route.ts:74 | none found |  | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/barcode/generate/route.ts | router |
| app/api/barcode/label/route.ts | router |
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
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/barcode/generate/route.ts | No static frontend caller was found for GET /api/barcode/generate. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/barcode/generate/route.ts | No static frontend caller was found for POST /api/barcode/generate. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/barcode/label/route.ts | No static frontend caller was found for POST /api/barcode/label. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query barcode`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/barcode/generate` | feature endpoint | no static caller found → POST /api/barcode/generate → app/api/barcode/generate/route.ts:25 | the client and handler locations, then each store boundary | exact |
| `POST /api/barcode/label` | feature endpoint | no static caller found → POST /api/barcode/label → app/api/barcode/label/route.ts:30 → AccessoryInventory → BusinessSettings → ClothInventory | the client and handler locations, then each store boundary | exact |
| `GET /api/barcode/generate` | feature endpoint | no static caller found → GET /api/barcode/generate → app/api/barcode/generate/route.ts:74 | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
