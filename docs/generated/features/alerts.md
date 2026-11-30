<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: alerts

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("alerts"))
    m1["Pages"]
      m2["/alerts"]
      m3["/alerts/#123;id#125;"]
    m4["API"]
      m5["GET /api/alerts"]
      m6["POST /api/alerts/mark-all-read"]
      m7["GET /api/alerts/#123;id#125;"]
      m8["PATCH /api/alerts/#123;id#125;/read"]
      m9["POST /api/alerts/generate"]
      m10["PATCH /api/alerts"]
      m11["POST /api/alerts/#123;id#125;/dismiss"]
    m12["Code: router"]
      m13["app/api/alerts/#91;id#93;/dismiss/route.ts"]
      m14["app/api/alerts/#91;id#93;/read/route.ts"]
      m15["app/api/alerts/#91;id#93;/route.ts"]
      m16["app/api/alerts/generate/route.ts"]
      m17["app/api/alerts/mark-all-read/route.ts"]
      m18["app/api/alerts/route.ts"]
    m19["Code: service"]
      m20["lib/audit.ts"]
      m21["lib/generate-alerts.ts"]
      m22["lib/purchase-order-items.ts"]
      m23["lib/reorder.ts"]
      m24["lib/settings.ts"]
    m25["Code: model"]
      m26["prisma/migrations/0_init/migration.sql"]
      m27["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m28["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m29["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m30["prisma/schema.prisma"]
      m31["scripts/fix-ownership.sql"]
    m32["Code: frontend"]
      m33["app/(dashboard)/alerts/#91;id#93;/page.tsx"]
      m34["app/(dashboard)/alerts/page.tsx"]
      m35["components/alerts/alert-card.tsx"]
      m36["components/alerts/mark-all-read-button.tsx"]
    m37["Stores"]
      m38["Alert (PostgreSQL table)"]
      m39["ClothInventory (PostgreSQL table)"]
      m40["AccessoryInventory (PostgreSQL table)"]
      m41["AuditLog (PostgreSQL table)"]
      m42["PurchaseOrder (PostgreSQL table)"]
      m43["Order (PostgreSQL table)"]
      m44["POItem (PostgreSQL table)"]
      m45["BusinessSettings (PostgreSQL table)"]
      m46["SupplierPrice (PostgreSQL table)"]
    m47["Gaps"]
      m48["API_HANDLER_WITHOUT_STATIC_CALLER app/api/alerts/generate/route.ts"]
      m49["API_HANDLER_WITHOUT_STATIC_CALLER app/api/alerts/route.ts"]
      m50["API_HANDLER_WITHOUT_STATIC_CALLER app/api/alerts/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/alerts` | app/api/alerts/route.ts:21 | none found | Alert | exact |
| POST | `/api/alerts/mark-all-read` | app/api/alerts/mark-all-read/route.ts:21 | components/alerts/mark-all-read-button.tsx:27 | Alert | exact |
| GET | `/api/alerts/{id}` | app/api/alerts/[id]/route.ts:26 | app/(dashboard)/alerts/[id]/page.tsx:103 | AccessoryInventory, Alert, ClothInventory | exact |
| PATCH | `/api/alerts/{id}/read` | app/api/alerts/[id]/read/route.ts:22 | components/alerts/alert-card.tsx:114, components/alerts/alert-card.tsx:80 | Alert | exact |
| POST | `/api/alerts/generate` | app/api/alerts/generate/route.ts:21 | none found | AccessoryInventory, Alert, AuditLog, BusinessSettings, ClothInventory, Order, POItem, PurchaseOrder, SupplierPrice | exact |
| PATCH | `/api/alerts` | app/api/alerts/route.ts:63 | none found | Alert | exact |
| POST | `/api/alerts/{id}/dismiss` | app/api/alerts/[id]/dismiss/route.ts:24 | app/(dashboard)/alerts/[id]/page.tsx:130, components/alerts/alert-card.tsx:100 | Alert | exact |

## Pages

| Route | File |
|---|---|
| `/alerts` | app/(dashboard)/alerts/page.tsx |
| `/alerts/{id}` | app/(dashboard)/alerts/[id]/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/alerts/[id]/page.tsx | frontend |
| app/(dashboard)/alerts/page.tsx | frontend |
| app/api/alerts/[id]/dismiss/route.ts | router |
| app/api/alerts/[id]/read/route.ts | router |
| app/api/alerts/[id]/route.ts | router |
| app/api/alerts/generate/route.ts | router |
| app/api/alerts/mark-all-read/route.ts | router |
| app/api/alerts/route.ts | router |
| components/alerts/alert-card.tsx | frontend |
| components/alerts/mark-all-read-button.tsx | frontend |
| lib/audit.ts | service |
| lib/generate-alerts.ts | service |
| lib/purchase-order-items.ts | service |
| lib/reorder.ts | service |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/customers`
- `GET /api/orders`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/alerts/generate/route.ts | No static frontend caller was found for POST /api/alerts/generate. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/alerts/route.ts | No static frontend caller was found for GET /api/alerts. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/alerts/route.ts | No static frontend caller was found for PATCH /api/alerts. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query alerts`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/alerts` | feature endpoint | no static caller found → GET /api/alerts → app/api/alerts/route.ts:21 → Alert | the client and handler locations, then each store boundary | exact |
| `POST /api/alerts/mark-all-read` | feature endpoint | components/alerts/mark-all-read-button.tsx:27 → POST /api/alerts/mark-all-read → app/api/alerts/mark-all-read/route.ts:21 → Alert | the client and handler locations, then each store boundary | exact |
| `GET /api/alerts/{id}` | feature endpoint | app/(dashboard)/alerts/[id]/page.tsx:103 → GET /api/alerts/{id} → app/api/alerts/[id]/route.ts:26 → AccessoryInventory → Alert → ClothInventory | the client and handler locations, then each store boundary | exact |
| `PATCH /api/alerts/{id}/read` | feature endpoint | components/alerts/alert-card.tsx:114 → components/alerts/alert-card.tsx:80 → PATCH /api/alerts/{id}/read → app/api/alerts/[id]/read/route.ts:22 → Alert | the client and handler locations, then each store boundary | exact |
| `POST /api/alerts/generate` | feature endpoint | no static caller found → POST /api/alerts/generate → app/api/alerts/generate/route.ts:21 → AccessoryInventory → Alert → AuditLog → BusinessSettings → ClothInventory → Order → POItem → PurchaseOrder → SupplierPrice | the client and handler locations, then each store boundary | exact |
| `PATCH /api/alerts` | feature endpoint | no static caller found → PATCH /api/alerts → app/api/alerts/route.ts:63 → Alert | the client and handler locations, then each store boundary | exact |
| `POST /api/alerts/{id}/dismiss` | feature endpoint | app/(dashboard)/alerts/[id]/page.tsx:130 → components/alerts/alert-card.tsx:100 → POST /api/alerts/{id}/dismiss → app/api/alerts/[id]/dismiss/route.ts:24 → Alert | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
