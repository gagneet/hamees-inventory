<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: garment-types

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("garment-types"))
    m1["Pages"]
      m2["/garment-types"]
      m3["/garment-types/#123;id#125;"]
      m4["/garment-types/new"]
      m5["/garment-types/#123;id#125;/edit"]
    m6["Code: frontend"]
      m7["app/(dashboard)/garment-types/#91;id#93;/edit/page.tsx"]
      m8["app/(dashboard)/garment-types/#91;id#93;/page.tsx"]
      m9["app/(dashboard)/garment-types/new/page.tsx"]
      m10["app/(dashboard)/garment-types/page.tsx"]
```

## Endpoints

None found.

## Pages

| Route | File |
|---|---|
| `/garment-types` | app/(dashboard)/garment-types/page.tsx |
| `/garment-types/{id}` | app/(dashboard)/garment-types/[id]/page.tsx |
| `/garment-types/new` | app/(dashboard)/garment-types/new/page.tsx |
| `/garment-types/{id}/edit` | app/(dashboard)/garment-types/[id]/edit/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/garment-types/[id]/edit/page.tsx | frontend |
| app/(dashboard)/garment-types/[id]/page.tsx | frontend |
| app/(dashboard)/garment-types/new/page.tsx | frontend |
| app/(dashboard)/garment-types/page.tsx | frontend |

## Calls to other groups

- `GET /api/garment-patterns`
- `GET /api/customers`
- `GET /api/orders`
- `GET /api/garment-patterns/{dynamic}`
- `DELETE /api/garment-patterns/{dynamic}`
- `POST /api/garment-patterns`
- `GET /api/inventory/accessories`
- `PATCH /api/garment-patterns/{dynamic}`

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query garment-types`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/garment-patterns` | outbound request | app/(dashboard)/garment-types/page.tsx:67 → GET /api/garment-patterns → app/api/garment-patterns/route.ts:52 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |
| `GET /api/garment-patterns/{id}` | outbound request | app/(dashboard)/garment-types/[id]/edit/page.tsx:96 → app/(dashboard)/garment-types/[id]/page.tsx:82 → GET /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:53 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `DELETE /api/garment-patterns/{id}` | outbound request | app/(dashboard)/garment-types/[id]/page.tsx:108 → DELETE /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:183 → GarmentPattern → OrderItem | the client and handler locations, then each store boundary | exact |
| `POST /api/garment-patterns` | outbound request | app/(dashboard)/garment-types/new/page.tsx:90 → POST /api/garment-patterns → app/api/garment-patterns/route.ts:88 → GarmentPattern | the client and handler locations, then each store boundary | exact |
| `GET /api/inventory/accessories` | outbound request | app/(dashboard)/garment-types/[id]/edit/page.tsx:83 → app/(dashboard)/garment-types/new/page.tsx:77 → GET /api/inventory/accessories → app/api/inventory/accessories/route.ts:41 → AccessoryInventory | the client and handler locations, then each store boundary | exact |
| `PATCH /api/garment-patterns/{id}` | outbound request | app/(dashboard)/garment-types/[id]/edit/page.tsx:138 → PATCH /api/garment-patterns/{id} → app/api/garment-patterns/[id]/route.ts:100 → GarmentAccessory → GarmentPattern | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
