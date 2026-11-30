<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Debugging guide

Repository Lens has no production runtime path: it reads source and writes this documentation. It does not add a logger, tracing SDK, dependency, middleware or build hook to the application.

## Start with static evidence

1. Run `repolens analyze --query <feature>` and open the bounded relationship graph.
2. Open that feature's page below and follow a request from its caller location to the handler and stores.
3. Look up an important function by name or `@functionlens:` id with `repolens lens --lookup <value>`.
4. Reproduce the failure and run the application's type checker, linter and tests alongside the static findings.

| Feature | Requests | Diagnostics | Evidence page | Query |
|---|---:|---|---|---|
| admin | 7 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/admin.md#debugging-plan) | `repolens analyze --query admin` |
| alerts | 9 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/alerts.md#debugging-plan) | `repolens analyze --query alerts` |
| auth | 2 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/auth.md#debugging-plan) | `repolens analyze --query auth` |
| barcode | 3 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/barcode.md#debugging-plan) | `repolens analyze --query barcode` |
| bulk-upload | 6 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/bulk-upload.md#debugging-plan) | `repolens analyze --query bulk-upload` |
| customers | 13 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/customers.md#debugging-plan) | `repolens analyze --query customers` |
| dashboard | 3 | none found | [open](features/dashboard.md#debugging-plan) | `repolens analyze --query dashboard` |
| design-uploads | 4 | none found | [open](features/design-uploads.md#debugging-plan) | `repolens analyze --query design-uploads` |
| enquiries | 3 | none found | [open](features/enquiries.md#debugging-plan) | `repolens analyze --query enquiries` |
| excel | 2 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/excel.md#debugging-plan) | `repolens analyze --query excel` |
| expenses | 7 | API_HANDLER_WITHOUT_STATIC_CALLER, DYNAMIC_HTTP_REQUEST | [open](features/expenses.md#debugging-plan) | `repolens analyze --query expenses` |
| garment-patterns | 6 | none found | [open](features/garment-patterns.md#debugging-plan) | `repolens analyze --query garment-patterns` |
| garment-types | 8 | none found | [open](features/garment-types.md#debugging-plan) | `repolens analyze --query garment-types` |
| health | 1 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/health.md#debugging-plan) | `repolens analyze --query health` |
| home | 0 | none found | [open](features/home.md#debugging-plan) | `repolens analyze --query home` |
| installments | 3 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/installments.md#debugging-plan) | `repolens analyze --query installments` |
| inventory | 18 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/inventory.md#debugging-plan) | `repolens analyze --query inventory` |
| login | 0 | none found | [open](features/login.md#debugging-plan) | `repolens analyze --query login` |
| measurements | 4 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/measurements.md#debugging-plan) | `repolens analyze --query measurements` |
| order | 1 | none found | [open](features/order.md#debugging-plan) | `repolens analyze --query order` |
| orders | 30 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/orders.md#debugging-plan) | `repolens analyze --query orders` |
| production | 4 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/production.md#debugging-plan) | `repolens analyze --query production` |
| public | 2 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/public.md#debugging-plan) | `repolens analyze --query public` |
| purchase-orders | 14 | DYNAMIC_HTTP_REQUEST | [open](features/purchase-orders.md#debugging-plan) | `repolens analyze --query purchase-orders` |
| reports | 4 | none found | [open](features/reports.md#debugging-plan) | `repolens analyze --query reports` |
| settings | 2 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/settings.md#debugging-plan) | `repolens analyze --query settings` |
| suppliers | 1 | none found | [open](features/suppliers.md#debugging-plan) | `repolens analyze --query suppliers` |
| track | 0 | none found | [open](features/track.md#debugging-plan) | `repolens analyze --query track` |
| users | 1 | none found | [open](features/users.md#debugging-plan) | `repolens analyze --query users` |
| whatsapp | 4 | API_HANDLER_WITHOUT_STATIC_CALLER | [open](features/whatsapp.md#debugging-plan) | `repolens analyze --query whatsapp` |

## If runtime telemetry is still needed

Add it deliberately at the client, route-handler and store boundaries listed on each feature page. Carry one trace or request id through the chain and record the route template, HTTP method, status, duration, error class and store operation.

Keep production cost bounded: enable detailed diagnostics through configuration, sample successful requests, retain errors, batch exports and measure overhead under representative load. Redact at the instrumentation boundary; do not record bodies, authorization headers, cookies or secrets.

Repository Lens only proposes the locations. Runtime instrumentation needs framework-specific review because middleware, authorization, deployment topology and live traffic are outside static evidence.
