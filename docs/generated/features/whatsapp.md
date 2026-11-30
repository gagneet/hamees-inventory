<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: whatsapp

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("whatsapp"))
    m1["API"]
      m2["POST /api/whatsapp/templates"]
      m3["GET /api/whatsapp/history"]
      m4["POST /api/whatsapp/send"]
      m5["GET /api/whatsapp/templates"]
    m6["Code: router"]
      m7["app/api/whatsapp/history/route.ts"]
      m8["app/api/whatsapp/send/route.ts"]
      m9["app/api/whatsapp/templates/route.ts"]
    m10["Code: service"]
      m11["lib/authz.ts"]
    m12["Code: model"]
      m13["prisma/migrations/0_init/migration.sql"]
      m14["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m15["prisma/migrations/20260912000000_money_minor_units/migration.sql"]
      m16["prisma/schema.prisma"]
      m17["scripts/fix-ownership.sql"]
    m18["Code: frontend"]
      m19["components/orders/send-whatsapp-button.tsx"]
    m20["Stores"]
      m21["WhatsAppTemplate (PostgreSQL table)"]
      m22["WhatsAppMessage (PostgreSQL table)"]
      m23["Order (PostgreSQL table)"]
      m24["Customer (PostgreSQL table)"]
    m25["Gaps"]
      m26["API_HANDLER_WITHOUT_STATIC_CALLER app/api/whatsapp/history/route.ts"]
      m27["API_HANDLER_WITHOUT_STATIC_CALLER app/api/whatsapp/templates/route.ts"]
      m28["API_HANDLER_WITHOUT_STATIC_CALLER app/api/whatsapp/templates/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/whatsapp/templates` | app/api/whatsapp/templates/route.ts:59 | none found | WhatsAppTemplate | exact |
| GET | `/api/whatsapp/history` | app/api/whatsapp/history/route.ts:25 | none found | WhatsAppMessage | exact |
| POST | `/api/whatsapp/send` | app/api/whatsapp/send/route.ts:32 | components/orders/send-whatsapp-button.tsx:50 | Customer, Order | exact |
| GET | `/api/whatsapp/templates` | app/api/whatsapp/templates/route.ts:29 | none found | WhatsAppTemplate | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/whatsapp/history/route.ts | router |
| app/api/whatsapp/send/route.ts | router |
| app/api/whatsapp/templates/route.ts | router |
| components/orders/send-whatsapp-button.tsx | frontend |
| lib/authz.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000000_money_minor_units/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/whatsapp/history/route.ts | No static frontend caller was found for GET /api/whatsapp/history. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/whatsapp/templates/route.ts | No static frontend caller was found for GET /api/whatsapp/templates. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/whatsapp/templates/route.ts | No static frontend caller was found for POST /api/whatsapp/templates. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query whatsapp`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/whatsapp/templates` | feature endpoint | no static caller found → POST /api/whatsapp/templates → app/api/whatsapp/templates/route.ts:59 → WhatsAppTemplate | the client and handler locations, then each store boundary | exact |
| `GET /api/whatsapp/history` | feature endpoint | no static caller found → GET /api/whatsapp/history → app/api/whatsapp/history/route.ts:25 → WhatsAppMessage | the client and handler locations, then each store boundary | exact |
| `POST /api/whatsapp/send` | feature endpoint | components/orders/send-whatsapp-button.tsx:50 → POST /api/whatsapp/send → app/api/whatsapp/send/route.ts:32 → Customer → Order | the client and handler locations, then each store boundary | exact |
| `GET /api/whatsapp/templates` | feature endpoint | no static caller found → GET /api/whatsapp/templates → app/api/whatsapp/templates/route.ts:29 → WhatsAppTemplate | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
