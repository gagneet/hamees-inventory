<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Feature group: enquiries

A feature group is a route area named by its first path segment, not a business feature. Rename it and write its purpose; the facts below are what the source shows.

```mermaid
mindmap
  root(("enquiries"))
    m1["Pages"]
      m2["/enquiries"]
    m3["API"]
      m4["GET /api/enquiries"]
      m5["PATCH /api/enquiries/#123;id#125;"]
      m6["POST /api/enquiries/#123;id#125;/convert"]
    m7["Code: router"]
      m8["app/api/enquiries/#91;id#93;/convert/route.ts"]
      m9["app/api/enquiries/#91;id#93;/route.ts"]
      m10["app/api/enquiries/route.ts"]
    m11["Code: service"]
      m12["lib/phone-lookup.ts"]
      m13["lib/settings.ts"]
    m14["Code: model"]
      m15["prisma/migrations/0_init/migration.sql"]
      m16["prisma/migrations/20260911000000_release_hardening/migration.sql"]
      m17["prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql"]
      m18["prisma/migrations/20260912120000_customer_enquiry/migration.sql"]
      m19["prisma/migrations/20260912130000_enquiry_kind/migration.sql"]
      m20["prisma/schema.prisma"]
      m21["scripts/fix-ownership.sql"]
    m22["Code: frontend"]
      m23["app/(dashboard)/enquiries/page.tsx"]
    m24["Stores"]
      m25["CustomerEnquiry (PostgreSQL table)"]
      m26["Customer (PostgreSQL table)"]
      m27["BusinessSettings (PostgreSQL table)"]
```

## Endpoints

| Method | Path | Handler | Callers | Stores | Resolution |
|---|---|---|---|---|---|
| GET | `/api/enquiries` | app/api/enquiries/route.ts:38 | app/(dashboard)/enquiries/page.tsx:117 | CustomerEnquiry | exact |
| PATCH | `/api/enquiries/{id}` | app/api/enquiries/[id]/route.ts:40 | app/(dashboard)/enquiries/page.tsx:139 | CustomerEnquiry | exact |
| POST | `/api/enquiries/{id}/convert` | app/api/enquiries/[id]/convert/route.ts:32 | app/(dashboard)/enquiries/page.tsx:160 | BusinessSettings, Customer, CustomerEnquiry | exact |

## Pages

| Route | File |
|---|---|
| `/enquiries` | app/(dashboard)/enquiries/page.tsx |

## Files by layer

| File | Layer |
|---|---|
| app/(dashboard)/enquiries/page.tsx | frontend |
| app/api/enquiries/[id]/convert/route.ts | router |
| app/api/enquiries/[id]/route.ts | router |
| app/api/enquiries/route.ts | router |
| lib/phone-lookup.ts | service |
| lib/settings.ts | service |
| prisma/migrations/0_init/migration.sql | model |
| prisma/migrations/20260911000000_release_hardening/migration.sql | model |
| prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | model |
| prisma/migrations/20260912120000_customer_enquiry/migration.sql | model |
| prisma/migrations/20260912130000_enquiry_kind/migration.sql | model |
| prisma/schema.prisma | model |
| scripts/fix-ownership.sql | model |

## Gaps

No diagnostics in this group's files or endpoints.

## Debugging plan

These are static trace candidates. Repository Lens adds no logger, span, dependency or build hook to the application.

Start with `repolens analyze --query enquiries`. If you add runtime telemetry, carry one trace or request id across the client, handler and store boundaries; record route templates, status, duration and error class, and exclude bodies, authorization headers, cookies and secrets.

| Request | Direction | Static chain | First check | Resolution |
|---|---|---|---|---|
| `GET /api/enquiries` | feature endpoint | app/(dashboard)/enquiries/page.tsx:117 → GET /api/enquiries → app/api/enquiries/route.ts:38 → CustomerEnquiry | the client and handler locations, then each store boundary | exact |
| `PATCH /api/enquiries/{id}` | feature endpoint | app/(dashboard)/enquiries/page.tsx:139 → PATCH /api/enquiries/{id} → app/api/enquiries/[id]/route.ts:40 → CustomerEnquiry | the client and handler locations, then each store boundary | exact |
| `POST /api/enquiries/{id}/convert` | feature endpoint | app/(dashboard)/enquiries/page.tsx:160 → POST /api/enquiries/{id}/convert → app/api/enquiries/[id]/convert/route.ts:32 → BusinessSettings → Customer → CustomerEnquiry | the client and handler locations, then each store boundary | exact |

## Not known from the source

- Business purpose and rules: the source shows what the code touches, not why.
- Authorization: middleware, guards and server-action checks are not modelled.
- Request and response shapes the source does not declare as models.
- Runtime behaviour: which branches run, feature flags, environment configuration.
