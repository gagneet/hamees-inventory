<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: auth

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("auth"))
    m1["API"]
      m2["POST /api/auth/#123;nextauth#125;"]
      m3["GET /api/auth/#123;nextauth#125;"]
    m4["Code: router"]
      m5["app/api/auth/#91;...nextauth#93;/route.ts"]
    m6["Code: frontend"]
      m7["lib/whatsapp/whatsapp-service.ts"]
    m8["Gaps"]
      m9["API_HANDLER_WITHOUT_STATIC_CALLER app/api/auth/#91;...nextauth#93;/route.ts"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| POST | `/api/auth/{nextauth}` | app/api/auth/[...nextauth]/route.ts:None | lib/whatsapp/whatsapp-service.ts:115 |  | exact |
| GET | `/api/auth/{nextauth}` | app/api/auth/[...nextauth]/route.ts:None | none found |  | exact |

## Pages

None found.

## Files by layer

| File | Layer |
|---|---|
| app/api/auth/[...nextauth]/route.ts | router |
| lib/whatsapp/whatsapp-service.ts | frontend |

## Gaps

| Code | Severity | Evidence | Message |
|---|---|---|---|
| API_HANDLER_WITHOUT_STATIC_CALLER | info | app/api/auth/[...nextauth]/route.ts | No static frontend caller was found for GET /api/auth/{dynamic}. |

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query auth`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `POST /api/auth/{nextauth}` | feature endpoint | lib/whatsapp/whatsapp-service.ts:115 → POST /api/auth/{nextauth} → app/api/auth/[...nextauth]/route.ts:None | the client and handler locations, then each store boundary | exact |
| `GET /api/auth/{nextauth}` | feature endpoint | no static caller found → GET /api/auth/{nextauth} → app/api/auth/[...nextauth]/route.ts:None | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
