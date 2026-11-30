<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: customers

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("customers"))
    m1["Pages"]
      m2["/customers/#123;id#125;/measurements/new"]
      m3["/customers/new"]
      m4["/customers/#123;id#125;/visual-measurements"]
      m5["/customers/#123;id#125;"]
      m6["/customers"]
    m7["API"]
      m8["PATCH /api/customers/#123;id#125;"]
      m9["GET /api/customers"]
      m10["GET /api/customers/#123;id#125;/measurements"]
      m11["PATCH /api/customers/#123;id#125;/measurements/#123;measurementId#125;"]
      m12["GET /api/customers/#123;id#125;/measurements/#123;measurementId#125;/history"]
      m13["GET /api/customers/returning"]
      m14["DELETE /api/customers/#123;id#125;"]
      m15["POST /api/customers/#123;id#125;/measurements"]
      m16["DELETE /api/customers/#123;id#125;/measurements/#123;measurementId#125;"]
      m17["GET /api/customers/#123;id#125;/measurements/#123;measurementId#125;"]
      m18["POST /api/customers"]
      m19["GET /api/customers/#123;id#125;"]
    m20["Code: router"]
      m21["app/api/customers/#91;id#93;/measurements/#91;measurementId#93;/history/route.ts"]
      m22["app/api/customers/#91;id#93;/measurements/#91;measurementId#93;/route.ts"]
      m23["app/api/customers/#91;id#93;/measurements/route.ts"]
      m24["app/api/customers/#91;id#93;/route.ts"]
      m25["app/api/customers/returning/route.ts"]
      m26["app/api/customers/route.ts"]
    m27["Code: service"]
      m28["lib/authz.ts"]
      m29["lib/phone-lookup.ts"]
      m30["lib/settings.ts"]
    m31["Code: model"]
      m32["prisma/migrations/0_init/migration.sql"]
      m33["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m34["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m35["prisma/schema.prisma"]
      m36["scripts/fix-ownership.sql"]
    m37["Code: frontend"]
      m38["app/(dashboard)/customers/#91;id#93;/measurements/new/page.tsx"]
      m39["app/(dashboard)/customers/#91;id#93;/page.tsx"]
      m40["app/(dashboard)/customers/#91;id#93;/visual-measurements/page.tsx"]
      m41["app/(dashboard)/customers/new/page.tsx"]
      m42["app/(dashboard)/customers/page.tsx"]
      m43["components/command-palette.tsx"]
      m44["components/customer-edit-dialog.tsx"]
      m45["components/customer-measurements-section.tsx"]
      m46["components/dashboard/customer-retention-chart.tsx"]
      m47["components/measurement-history-dialog.tsx"]
      m48["components/measurements/visual-measurement-tool.tsx"]
      m49["components/orders/add-order-item-measurement-dialog.tsx"]
      m50["components/orders/customer-selector.tsx"]
      m51["components/orders/edit-measurement-dialog.tsx"]
    m52["Stores"]
      m53["Customer (PostgreSQL table)"]
      m54["BusinessSettings (PostgreSQL table)"]
      m55["Measurement (PostgreSQL table)"]
    m56["Gaps"]
      m57["API_HANDLER_WITHOUT_STATIC_CALLER app/api/customers/#91;id#93;/measurements/#91;measureme"]
      m58["API_HANDLER_WITHOUT_STATIC_CALLER app/api/customers/#91;id#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| PATCH | `/api/customers/{id}` | app/api/customers/[id]/route.ts:105 | components/customer-edit-dialog.tsx:73 | BusinessSettings, Customer | exact |
| GET | `/api/customers` | app/api/customers/route.ts:50 | app/(dashboard)/customers/page.tsx:106, app/(dashboard)/orders/new/page.tsx:207, components/command-palette.tsx:116 | BusinessSettings, Customer | exact |
| GET | `/api/customers/{id}/measurements` | app/api/customers/[id]/measurements/route.ts:56 | components/measurements/visual-measurement-tool.tsx:167, components/orders/add-order-item-measurement-dialog.tsx:171 | Customer, Measurement | exact |
| PATCH | `/api/customers/{id}/measurements/{measurementId}` | app/api/customers/[id]/measurements/[measurementId]/route.ts:121 | components/orders/edit-measurement-dialog.tsx:192 | Customer, Measurement | exact |
| GET | `/api/customers/{id}/measurements/{measurementId}/history` | app/api/customers/[id]/measurements/[measurementId]/history/route.ts:23 | components/measurement-history-dialog.tsx:77 | Customer, Measurement | exact |
| GET | `/api/customers/returning` | app/api/customers/returning/route.ts:23 | components/dashboard/customer-retention-chart.tsx:61 | Customer | exact |
| DELETE | `/api/customers/{id}` | app/api/customers/[id]/route.ts:171 | none found | Customer | exact |
| POST | `/api/customers/{id}/measurements` | app/api/customers/[id]/measurements/route.ts:110 | components/measurements/visual-measurement-tool.tsx:139 | Customer, Measurement | exact |
| DELETE | `/api/customers/{id}/measurements/{measurementId}` | app/api/customers/[id]/measurements/[measurementId]/route.ts:236 | components/customer-measurements-section.tsx:112 | Customer, Measurement | exact |
| GET | `/api/customers/{id}/measurements/{measurementId}` | app/api/customers/[id]/measurements/[measurementId]/route.ts:57 | none found | Customer, Measurement | exact |
| POST | `/api/customers` | app/api/customers/route.ts:151 | app/(dashboard)/customers/new/page.tsx:62, components/orders/customer-selector.tsx:110 | BusinessSettings, Customer | exact |
| GET | `/api/customers/{id}` | app/api/customers/[id]/route.ts:44 | components/orders/customer-selector.tsx:335 | Customer | exact |

## Pages

| Route | File |
|---|---|
| `/customers/{id}/measurements/new` | app/(dashboard)/customers/[id]/measurements/new/page.tsx |
| `/customers/new` | app/(dashboard)/customers/new/page.tsx |
| `/customers/{id}/visual-measurements` | app/(dashboard)/customers/[id]/visual-measurements/page.tsx |
| `/customers/{id}` | app/(dashboard)/customers/[id]/page.tsx |
| `/customers` | app/(dashboard)/customers/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/customers/[id]/measurements/new/page.tsx | frontend |
| app/(dashboard)/customers/[id]/page.tsx | frontend |
| app/(dashboard)/customers/[id]/visual-measurements/page.tsx | frontend |
| app/(dashboard)/customers/new/page.tsx | frontend |
| app/(dashboard)/customers/page.tsx | frontend |
| app/api/customers/[id]/measurements/[measurementId]/history/route.ts | router |
| app/api/customers/[id]/measurements/[measurementId]/route.ts | router |
| app/api/customers/[id]/measurements/route.ts | router |
| app/api/customers/[id]/route.ts | router |
| app/api/customers/returning/route.ts | router |
| app/api/customers/route.ts | router |
| components/command-palette.tsx | frontend |
| components/customer-edit-dialog.tsx | frontend |
| components/customer-measurements-section.tsx | frontend |
| components/dashboard/customer-retention-chart.tsx | frontend |
| components/measurement-history-dialog.tsx | frontend |
| components/measurements/visual-measurement-tool.tsx | frontend |
| components/orders/add-order-item-measurement-dialog.tsx | frontend |
| components/orders/customer-selector.tsx | frontend |
| components/orders/edit-measurement-dialog.tsx | frontend |
| lib/authz.ts | service |
| lib/phone-lookup.ts | service |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/orders`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/customers/[id]/measurements/[measurementId]/route.ts | No static frontend caller was found for GET /api/customers/{dynamic}/measurements/{dynamic}. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/customers/[id]/route.ts | No static frontend caller was found for DELETE /api/customers/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query customers`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `PATCH /api/customers/{id}` | feature endpoint | components/customer-edit-dialog.tsx:73 → PATCH /api/customers/{id} → app/api/customers/[id]/route.ts:105 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | feature endpoint | app/(dashboard)/customers/page.tsx:106 → app/(dashboard)/orders/new/page.tsx:207 → components/command-palette.tsx:116 → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}/measurements` | feature endpoint | components/measurements/visual-measurement-tool.tsx:167 → components/orders/add-order-item-measurement-dialog.tsx:171 → GET /api/customers/{id}/measurements → app/api/customers/[id]/measurements/route.ts:56 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `PATCH /api/customers/{id}/measurements/{measurementId}` | feature endpoint | components/orders/edit-measurement-dialog.tsx:192 → PATCH /api/customers/{id}/measurements/{measurementId} → app/api/customers/[id]/measurements/[measurementId]/route.ts:121 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}/measurements/{measurementId}/history` | feature endpoint | components/measurement-history-dialog.tsx:77 → GET /api/customers/{id}/measurements/{measurementId}/history → app/api/customers/[id]/measurements/[measurementId]/history/route.ts:23 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/returning` | feature endpoint | components/dashboard/customer-retention-chart.tsx:61 → GET /api/customers/returning → app/api/customers/returning/route.ts:23 → Customer | the client and handler locations, then each store boundary | exact |
| `DELETE /api/customers/{id}` | feature endpoint | no static caller found → DELETE /api/customers/{id} → app/api/customers/[id]/route.ts:171 → Customer | the client and handler locations, then each store boundary | exact |
| `POST /api/customers/{id}/measurements` | feature endpoint | components/measurements/visual-measurement-tool.tsx:139 → POST /api/customers/{id}/measurements → app/api/customers/[id]/measurements/route.ts:110 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `DELETE /api/customers/{id}/measurements/{measurementId}` | feature endpoint | components/customer-measurements-section.tsx:112 → DELETE /api/customers/{id}/measurements/{measurementId} → app/api/customers/[id]/measurements/[measurementId]/route.ts:236 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}/measurements/{measurementId}` | feature endpoint | no static caller found → GET /api/customers/{id}/measurements/{measurementId} → app/api/customers/[id]/measurements/[measurementId]/route.ts:57 → Customer → Measurement | the client and handler locations, then each store boundary | exact |
| `POST /api/customers` | feature endpoint | app/(dashboard)/customers/new/page.tsx:62 → components/orders/customer-selector.tsx:110 → POST /api/customers → app/api/customers/route.ts:151 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/customers/{id}` | feature endpoint | components/orders/customer-selector.tsx:335 → GET /api/customers/{id} → app/api/customers/[id]/route.ts:44 → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | components/command-palette.tsx:119 → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
