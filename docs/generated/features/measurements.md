<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: measurements

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("measurements"))
    m1["API"]
      m2["GET /api/measurements/#123;id#125;"]
      m3["POST /api/measurements/compare"]
      m4["DELETE /api/measurements/#123;id#125;"]
      m5["PATCH /api/measurements/#123;id#125;"]
    m6["Code: router"]
      m7["app/api/measurements/#91;id#93;/route.ts"]
      m8["app/api/measurements/compare/route.ts"]
    m9["Code: model"]
      m10["prisma/migrations/0_init/migration.sql"]
      m11["prisma/schema.prisma"]
      m12["scripts/fix-ownership.sql"]
    m13["Code: frontend"]
      m14["components/measurements/measurement-history.tsx"]
    m15["Stores"]
      m16["Measurement (PostgreSQL table)"]
    m17["Gaps"]
      m18["API_HANDLER_WITHOUT_STATIC_CALLER app/api/measurements/#91;id#93;/route.ts"]
      m19["API_HANDLER_WITHOUT_STATIC_CALLER app/api/measurements/#91;id#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/measurements/{id}` | app/api/measurements/[id]/route.ts:42 | none found | Measurement | exact |
| POST | `/api/measurements/compare` | app/api/measurements/compare/route.ts:28 | components/measurements/measurement-history.tsx:27 | Measurement | exact |
| DELETE | `/api/measurements/{id}` | app/api/measurements/[id]/route.ts:138 | components/measurements/measurement-history.tsx:46 | Measurement | exact |
| PATCH | `/api/measurements/{id}` | app/api/measurements/[id]/route.ts:89 | none found | Measurement | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/measurements/[id]/route.ts | router |
| app/api/measurements/compare/route.ts | router |
| components/measurements/measurement-history.tsx | frontend |
| prisma/migrations/0_init/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/measurements/[id]/route.ts | No static frontend caller was found for GET /api/measurements/{dynamic}. |
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/measurements/[id]/route.ts | No static frontend caller was found for PATCH /api/measurements/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query measurements`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/measurements/{id}` | feature endpoint | no static caller found → GET /api/measurements/{id} → app/api/measurements/[id]/route.ts:42 → Measurement | the client and handler locations, then each store boundary | exact |
| `POST /api/measurements/compare` | feature endpoint | components/measurements/measurement-history.tsx:27 → POST /api/measurements/compare → app/api/measurements/compare/route.ts:28 → Measurement | the client and handler locations, then each store boundary | exact |
| `DELETE /api/measurements/{id}` | feature endpoint | components/measurements/measurement-history.tsx:46 → DELETE /api/measurements/{id} → app/api/measurements/[id]/route.ts:138 → Measurement | the client and handler locations, then each store boundary | exact |
| `PATCH /api/measurements/{id}` | feature endpoint | no static caller found → PATCH /api/measurements/{id} → app/api/measurements/[id]/route.ts:89 → Measurement | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
