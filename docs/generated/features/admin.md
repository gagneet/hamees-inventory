<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: admin

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("admin"))
    m1["Pages"]
      m2["/admin/settings"]
    m3["API"]
      m4["GET /api/admin/users/#123;id#125;"]
      m5["PATCH /api/admin/users/#123;id#125;"]
      m6["POST /api/admin/users"]
      m7["GET /api/admin/users"]
    m8["Code: router"]
      m9["app/api/admin/users/#91;id#93;/route.ts"]
      m10["app/api/admin/users/route.ts"]
    m11["Code: service"]
      m12["lib/audit.ts"]
      m13["lib/user-admin.ts"]
    m14["Code: model"]
      m15["prisma/migrations/0_init/migration.sql"]
      m16["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m17["prisma/schema.prisma"]
      m18["scripts/fix-ownership.sql"]
    m19["Code: frontend"]
      m20["app/(dashboard)/admin/settings/page.tsx"]
      m21["components/admin/users-manager.tsx"]
    m22["Stores"]
      m23["User (PostgreSQL table)"]
      m24["AuditLog (PostgreSQL table)"]
    m25["Gaps"]
      m26["API_HANDLER_WITHOUT_STATIC_CALLER app/api/admin/users/#91;id#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/admin/users/{id}` | app/api/admin/users/[id]/route.ts:38 | none found | User | exact |
| PATCH | `/api/admin/users/{id}` | app/api/admin/users/[id]/route.ts:73 | components/admin/users-manager.tsx:145, components/admin/users-manager.tsx:172 | AuditLog, User | exact |
| POST | `/api/admin/users` | app/api/admin/users/route.ts:61 | components/admin/users-manager.tsx:117 | AuditLog, User | exact |
| GET | `/api/admin/users` | app/api/admin/users/route.ts:33 | components/admin/users-manager.tsx:92 | User | exact |

## Pages

| Route | File |
|---|---|
| `/admin/settings` | app/(dashboard)/admin/settings/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/admin/settings/page.tsx | frontend |
| app/api/admin/users/[id]/route.ts | router |
| app/api/admin/users/route.ts | router |
| components/admin/users-manager.tsx | frontend |
| lib/audit.ts | service |
| lib/user-admin.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Calls to other groups

- `GET /api/customers`
- `GET /api/orders`
- `PUT /api/settings`

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/admin/users/[id]/route.ts | No static frontend caller was found for GET /api/admin/users/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query admin`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/admin/users/{id}` | feature endpoint | no static caller found → GET /api/admin/users/{id} → app/api/admin/users/[id]/route.ts:38 → User | the client and handler locations, then each store boundary | exact |
| `PATCH /api/admin/users/{id}` | feature endpoint | components/admin/users-manager.tsx:145 → components/admin/users-manager.tsx:172 → PATCH /api/admin/users/{id} → app/api/admin/users/[id]/route.ts:73 → AuditLog → User | the client and handler locations, then each store boundary | exact |
| `POST /api/admin/users` | feature endpoint | components/admin/users-manager.tsx:117 → POST /api/admin/users → app/api/admin/users/route.ts:61 → AuditLog → User | the client and handler locations, then each store boundary | exact |
| `GET /api/admin/users` | feature endpoint | components/admin/users-manager.tsx:92 → GET /api/admin/users → app/api/admin/users/route.ts:33 → User | the client and handler locations, then each store boundary | exact |
| `GET /api/customers` | outbound request | no static caller found → GET /api/customers → app/api/customers/route.ts:50 → BusinessSettings → Customer | the client and handler locations, then each store boundary | exact |
| `GET /api/orders` | outbound request | no static caller found → GET /api/orders → app/api/orders/route.ts:101 → Order | the client and handler locations, then each store boundary | exact |
| `PUT /api/settings` | outbound request | no static caller found → PUT /api/settings → app/api/settings/route.ts:138 → AccessoryInventory → AuditLog → BusinessSettings → ClothInventory → Expense → Order → PurchaseOrder | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
