# FeatureTrace Tour: `measurements`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:measurements` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `Customer`, `Measurement`, `OrderItem` |
| Files in chain | 14 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/customers/[id]/measurements/new/page.tsx`

> page /customers/{id}/measurements/new

**Data flow:** page /customers/{id}/measurements/new → queries in this file → Customer.

---

**Step 2** — `app/(dashboard)/customers/[id]/visual-measurements/page.tsx`

> page /customers/{id}/visual-measurements

**Data flow:** page /customers/{id}/visual-measurements → queries in this file → Customer.

---

**Step 3** — `components/customer-measurements-section.tsx`

> API client for DELETE /api/customers/{id}/measurements/{measurementId}

**Data flow:** browser → DELETE /api/customers/{id}/measurements/{measurementId} → Customer, Measurement.

**Related files:**
- `app/api/customers/[id]/measurements/[measurementId]/route.ts`

---

**Step 4** — `components/measurement-history-dialog.tsx`

> API client for GET /api/customers/{id}/measurements/{measurementId}/history

**Data flow:** browser → GET /api/customers/{id}/measurements/{measurementId}/history → Customer, Measurement.

**Related files:**
- `app/api/customers/[id]/measurements/[measurementId]/history/route.ts`

---

**Step 5** — `components/measurements/measurement-history.tsx`

> API client for DELETE /api/measurements/{id}, POST /api/measurements/compare

**Data flow:** browser → DELETE /api/measurements/{id}, POST /api/measurements/compare → Measurement.

**Related files:**
- `app/api/measurements/[id]/route.ts`
- `app/api/measurements/compare/route.ts`

---

**Step 6** — `components/measurements/visual-measurement-tool.tsx`

> API client for GET /api/customers/{id}/measurements, POST /api/customers/{id}/measurements

**Data flow:** browser → GET /api/customers/{id}/measurements, POST /api/customers/{id}/measurements → Customer, Measurement.

**Related files:**
- `app/api/customers/[id]/measurements/route.ts`

---

**Step 7** — `components/orders/add-order-item-measurement-dialog.tsx`

> API client for GET /api/customers/{id}/measurements, POST /api/orders/{id}/items/{itemId}/measurement

**Data flow:** browser → GET /api/customers/{id}/measurements, POST /api/orders/{id}/items/{itemId}/measurement → Customer, Measurement, OrderItem.

**Related files:**
- `app/api/customers/[id]/measurements/route.ts`
- `app/api/orders/[id]/items/[itemId]/measurement/route.ts`

---

**Step 8** — `components/orders/edit-measurement-dialog.tsx`

> API client for PATCH /api/customers/{id}/measurements/{measurementId}

**Data flow:** browser → PATCH /api/customers/{id}/measurements/{measurementId} → Customer, Measurement.

**Related files:**
- `app/api/customers/[id]/measurements/[measurementId]/route.ts`

---

### 🔌 Router Layer

**Step 9** — `app/api/customers/[id]/measurements/[measurementId]/history/route.ts`

> API GET /api/customers/{id}/measurements/{measurementId}/history

**Data flow:** components/measurement-history-dialog.tsx → GET /api/customers/{id}/measurements/{measurementId}/history → Customer, Measurement.

**Related files:**
- `lib/authz.ts`
- `components/measurement-history-dialog.tsx`

**Tables:** `Customer`, `Measurement`

---

**Step 10** — `app/api/customers/[id]/measurements/[measurementId]/route.ts`

> API GET, PATCH, DELETE /api/customers/{id}/measurements/{measurementId}

**Data flow:** components/orders/edit-measurement-dialog.tsx, components/customer-measurements-section.tsx → GET, PATCH, DELETE /api/customers/{id}/measurements/{measurementId} → Customer, Measurement.

**Related files:**
- `lib/authz.ts`
- `components/customer-measurements-section.tsx`
- `components/orders/edit-measurement-dialog.tsx`

**Tables:** `Customer`, `Measurement`

---

**Step 11** — `app/api/customers/[id]/measurements/route.ts`

> API GET, POST /api/customers/{id}/measurements

**Data flow:** components/measurements/visual-measurement-tool.tsx, components/orders/add-order-item-measurement-dialog.tsx → GET, POST /api/customers/{id}/measurements → Customer, Measurement.

**Related files:**
- `lib/authz.ts`
- `components/measurements/visual-measurement-tool.tsx`
- `components/orders/add-order-item-measurement-dialog.tsx`

**Tables:** `Customer`, `Measurement`

---

**Step 12** — `app/api/measurements/[id]/route.ts`

> API GET, PATCH, DELETE /api/measurements/{id}

**Data flow:** components/measurements/measurement-history.tsx → GET, PATCH, DELETE /api/measurements/{id} → Measurement.

**Related files:**
- `components/measurements/measurement-history.tsx`
- `lib/authz.ts`

**Tables:** `Measurement`

---

**Step 13** — `app/api/measurements/compare/route.ts`

> API POST /api/measurements/compare

**Data flow:** components/measurements/measurement-history.tsx → POST /api/measurements/compare → Measurement.

**Related files:**
- `components/measurements/measurement-history.tsx`
- `lib/authz.ts`

**Tables:** `Measurement`

---

**Step 14** — `app/api/orders/[id]/items/[itemId]/measurement/route.ts`

> API POST /api/orders/{id}/items/{itemId}/measurement

**Data flow:** components/orders/add-order-item-measurement-dialog.tsx → POST /api/orders/{id}/items/{itemId}/measurement → Measurement, OrderItem.

**Related files:**
- `lib/authz.ts`
- `components/orders/add-order-item-measurement-dialog.tsx`

**Tables:** `Measurement`, `OrderItem`

---
