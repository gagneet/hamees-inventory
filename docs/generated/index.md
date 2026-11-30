<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Generated documentation

Drafted from static evidence by `repolens docs generate`. Review before publishing; regenerate after the code changes.

Analysis complete: **yes**

| Output | What it holds | Limit |
|---|---|---|
| [openapi.json](openapi.json) | 113 operations, 0 unserved calls | Paths, methods and path parameters come from route declarations; request and response schemas are only named when the source declares a model, and every unresolved part is listed in `x-repolens-gaps` rather than guessed (conservatively: `authentication` and `query parameters` are listed on every operation). A route that answers every method (a Pages Router API route) is under the path-item extension `x-repolens-any-method`, which Swagger UI and client generators do not show. |
| [schema.md](schema.md) ([.mmd](schema.mmd)) | 27 stores | The ER diagram shows only columns declared in scanned `CREATE TABLE`/`ALTER TABLE` DDL or a PostgreSQL Prisma schema, and relationships declared as foreign keys; MongoDB fields are not inferred. SQL files apply in path order, with `DROP TABLE`, `DROP COLUMN`, `RENAME` and `SET`/`DROP NOT NULL` applied; a dropped constraint is not, and `public.t` and `t` are separate tables. |
| [architecture.md](architecture.md) ([.mmd](architecture.mmd)) | 30 feature groups | Feature groups are route areas named by their first path segment, not business features, and the edges are static evidence, not observed traffic. |
| [debugging.md](debugging.md) | static trace plans for 30 feature groups | Trace points are candidates from static evidence. Repository Lens installs no runtime instrumentation and cannot prove which path executes in production. |
| features/ | one page and one context pack per group | Each group page lists the evidence the scan found and its diagnostics; an empty section means nothing was found, not that nothing exists. |

## Feature groups

- [admin](features/admin.md) ([context](features/admin.context.json)): 1 page, 4 endpoints, 2 stores
- [alerts](features/alerts.md) ([context](features/alerts.context.json)): 2 pages, 7 endpoints, 9 stores
- [auth](features/auth.md) ([context](features/auth.context.json)): 0 pages, 2 endpoints, 0 stores
- [barcode](features/barcode.md) ([context](features/barcode.context.json)): 0 pages, 3 endpoints, 3 stores
- [bulk-upload](features/bulk-upload.md) ([context](features/bulk-upload.context.json)): 1 page, 4 endpoints, 21 stores
- [customers](features/customers.md) ([context](features/customers.context.json)): 5 pages, 12 endpoints, 3 stores
- [dashboard](features/dashboard.md) ([context](features/dashboard.context.json)): 1 page, 1 endpoint, 17 stores
- [design-uploads](features/design-uploads.md) ([context](features/design-uploads.context.json)): 0 pages, 4 endpoints, 2 stores
- [enquiries](features/enquiries.md) ([context](features/enquiries.context.json)): 1 page, 3 endpoints, 3 stores
- [excel](features/excel.md) ([context](features/excel.context.json)): 0 pages, 2 endpoints, 8 stores
- [expenses](features/expenses.md) ([context](features/expenses.context.json)): 1 page, 5 endpoints, 4 stores
- [garment-patterns](features/garment-patterns.md) ([context](features/garment-patterns.context.json)): 0 pages, 6 endpoints, 3 stores
- [garment-types](features/garment-types.md) ([context](features/garment-types.context.json)): 4 pages, 0 endpoints, 0 stores
- [health](features/health.md) ([context](features/health.context.json)): 0 pages, 1 endpoint, 0 stores
- [home](features/home.md) ([context](features/home.context.json)): 1 page, 0 endpoints, 0 stores
- [installments](features/installments.md) ([context](features/installments.context.json)): 0 pages, 3 endpoints, 3 stores
- [inventory](features/inventory.md) ([context](features/inventory.context.json)): 3 pages, 16 endpoints, 12 stores
- [login](features/login.md) ([context](features/login.context.json)): 1 page, 0 endpoints, 1 store
- [measurements](features/measurements.md) ([context](features/measurements.context.json)): 0 pages, 4 endpoints, 1 store
- [order](features/order.md) ([context](features/order.context.json)): 1 page, 0 endpoints, 2 stores
- [orders](features/orders.md) ([context](features/orders.context.json)): 4 pages, 13 endpoints, 18 stores
- [production](features/production.md) ([context](features/production.context.json)): 2 pages, 2 endpoints, 5 stores
- [public](features/public.md) ([context](features/public.context.json)): 0 pages, 2 endpoints, 3 stores
- [purchase-orders](features/purchase-orders.md) ([context](features/purchase-orders.context.json)): 3 pages, 7 endpoints, 10 stores
- [reports](features/reports.md) ([context](features/reports.context.json)): 5 pages, 4 endpoints, 9 stores
- [settings](features/settings.md) ([context](features/settings.context.json)): 0 pages, 2 endpoints, 7 stores
- [suppliers](features/suppliers.md) ([context](features/suppliers.context.json)): 0 pages, 1 endpoint, 1 store
- [track](features/track.md) ([context](features/track.context.json)): 1 page, 0 endpoints, 2 stores
- [users](features/users.md) ([context](features/users.context.json)): 0 pages, 1 endpoint, 1 store
- [whatsapp](features/whatsapp.md) ([context](features/whatsapp.context.json)): 0 pages, 4 endpoints, 4 stores
