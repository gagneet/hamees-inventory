# FeatureTrace Tour: `customers`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:customers` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `BusinessSettings`, `Customer` |
| Files in chain | 10 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/customers/[id]/page.tsx`

> page /customers/{id}

**Data flow:** page /customers/{id} → queries in this file → Customer.

---

**Step 2** — `app/(dashboard)/customers/new/page.tsx`

> page /customers/new

**Data flow:** page /customers/new → POST /api/customers → BusinessSettings, Customer.

**Related files:**
- `app/api/customers/route.ts`

---

**Step 3** — `app/(dashboard)/customers/page.tsx`

> page /customers

**Data flow:** page /customers → GET /api/customers → BusinessSettings, Customer.

**Related files:**
- `app/api/customers/route.ts`

---

**Step 4** — `components/command-palette.tsx`

> API client for GET /api/customers, GET /api/orders

**Data flow:** browser → GET /api/customers, GET /api/orders → BusinessSettings, Customer, Order.

**Related files:**
- `app/api/customers/route.ts`
- `app/api/orders/route.ts`

---

**Step 5** — `components/customer-edit-dialog.tsx`

> API client for PATCH /api/customers/{id}

**Data flow:** browser → PATCH /api/customers/{id} → BusinessSettings, Customer.

**Related files:**
- `app/api/customers/[id]/route.ts`

---

**Step 6** — `components/orders/customer-selector.tsx`

> API client for GET /api/customers/{id}, GET /api/orders/{id}, POST /api/customers

**Data flow:** browser → GET /api/customers/{id}, GET /api/orders/{id}, POST /api/customers → BusinessSettings, Customer, Order.

**Related files:**
- `app/api/customers/[id]/route.ts`
- `app/api/customers/route.ts`
- `app/api/orders/[id]/route.ts`

---

### 🔌 Router Layer

**Step 7** — `app/api/customers/[id]/route.ts`

> API GET, PATCH, DELETE /api/customers/{id}

**Data flow:** components/customer-edit-dialog.tsx, components/orders/customer-selector.tsx → GET, PATCH, DELETE /api/customers/{id} → BusinessSettings, Customer.

**Related files:**
- `lib/authz.ts`
- `lib/phone-lookup.ts`
- `lib/settings.ts`
- `components/customer-edit-dialog.tsx`
- `components/orders/customer-selector.tsx`

**Tables:** `BusinessSettings`, `Customer`

---

**Step 8** — `app/api/customers/returning/route.ts`

> API GET /api/customers/returning

**Data flow:** components/dashboard/customer-retention-chart.tsx → GET /api/customers/returning → Customer.

**Related files:**
- `lib/authz.ts`
- `components/dashboard/customer-retention-chart.tsx`

**Tables:** `Customer`

---

**Step 9** — `app/api/customers/route.ts`

> API GET, POST /api/customers

**Data flow:** page /customers, page /orders/new, components/command-palette.tsx and 2 more → GET, POST /api/customers → BusinessSettings, Customer.

**Related files:**
- `lib/authz.ts`
- `lib/phone-lookup.ts`
- `lib/settings.ts`
- `app/(dashboard)/customers/new/page.tsx`
- `app/(dashboard)/customers/page.tsx`
- `components/command-palette.tsx`

**Tables:** `BusinessSettings`, `Customer`

---

### ⚙️ Service Layer

**Step 10** — `lib/phone-lookup.ts`

> data access for Customer

**Data flow:** API PATCH /api/customers/{id}, POST /api/bulk-upload/preview, POST /api/bulk-upload/process and 3 more → findCustomersByPhone → Customer (reads).

**Related files:**
- `app/api/bulk-upload/preview/route.ts`
- `app/api/bulk-upload/process/route.ts`
- `lib/excel-processor.ts`
- `lib/excel-upload.ts`
- `app/api/customers/[id]/route.ts`

**Tables:** `Customer`

---
