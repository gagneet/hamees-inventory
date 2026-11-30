<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: settings

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("settings"))
    m1["API"]
      m2["GET /api/settings"]
      m3["PUT /api/settings"]
    m4["Code: router"]
      m5["app/api/settings/route.ts"]
    m6["Code: service"]
      m7["lib/audit.ts"]
      m8["lib/settings.ts"]
    m9["Code: model"]
      m10["prisma/migrations/0_init/migration.sql"]
      m11["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m12["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m13["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m14["prisma/schema.prisma"]
      m15["scripts/fix-ownership.sql"]
    m16["Code: frontend"]
      m17["components/admin/business-settings-form.tsx"]
    m18["Stores"]
      m19["BusinessSettings (PostgreSQL table)"]
      m20["AuditLog (PostgreSQL table)"]
      m21["Order (PostgreSQL table)"]
      m22["PurchaseOrder (PostgreSQL table)"]
      m23["Expense (PostgreSQL table)"]
      m24["ClothInventory (PostgreSQL table)"]
      m25["AccessoryInventory (PostgreSQL table)"]
    m26["Gaps"]
      m27["API_HANDLER_WITHOUT_STATIC_CALLER app/api/settings/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/settings` | app/api/settings/route.ts:106 | none found | BusinessSettings | exact |
| PUT | `/api/settings` | app/api/settings/route.ts:138 | components/admin/business-settings-form.tsx:211 | AccessoryInventory, AuditLog, BusinessSettings, ClothInventory, Expense, Order, PurchaseOrder | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/settings/route.ts | router |
| components/admin/business-settings-form.tsx | frontend |
| lib/audit.ts | service |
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
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/settings/route.ts | No static frontend caller was found for GET /api/settings. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query settings`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/settings` | feature endpoint | no static caller found → GET /api/settings → app/api/settings/route.ts:106 → BusinessSettings | the client and handler locations, then each store boundary | exact |
| `PUT /api/settings` | feature endpoint | components/admin/business-settings-form.tsx:211 → PUT /api/settings → app/api/settings/route.ts:138 → AccessoryInventory → AuditLog → BusinessSettings → ClothInventory → Expense → Order → PurchaseOrder | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
