# FeatureTrace Tour: `payments`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:payments` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `BusinessSettings`, `Order`, `OrderHistory`, `PaymentInstallment` |
| Files in chain | 5 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `components/orders/record-payment-dialog.tsx`

> API client for POST /api/orders/{id}/payments

**Data flow:** browser → POST /api/orders/{id}/payments → BusinessSettings, Order, OrderHistory and 1 more.

**Related files:**
- `app/api/orders/[id]/payments/route.ts`

---

**Step 2** — `components/payment-installments.tsx`

> API client for GET /api/orders/{id}/installments, PATCH /api/installments/{id}

**Data flow:** browser → GET /api/orders/{id}/installments, PATCH /api/installments/{id} → BusinessSettings, Order, PaymentInstallment.

**Related files:**
- `app/api/installments/[id]/route.ts`
- `app/api/orders/[id]/installments/route.ts`

---

### 🔌 Router Layer

**Step 3** — `app/api/installments/[id]/route.ts`

> API GET, PATCH, DELETE /api/installments/{id}

**Data flow:** components/payment-installments.tsx → GET, PATCH, DELETE /api/installments/{id} → BusinessSettings, Order, PaymentInstallment.

**Related files:**
- `lib/authz.ts`
- `lib/order-finance.ts`
- `lib/settings.ts`
- `components/payment-installments.tsx`

**Tables:** `BusinessSettings`, `Order`, `PaymentInstallment`

---

**Step 4** — `app/api/orders/[id]/installments/route.ts`

> API GET, POST /api/orders/{id}/installments

**Data flow:** components/payment-installments.tsx → GET, POST /api/orders/{id}/installments → Order, PaymentInstallment.

**Related files:**
- `lib/authz.ts`
- `components/payment-installments.tsx`

**Tables:** `Order`, `PaymentInstallment`

---

**Step 5** — `app/api/orders/[id]/payments/route.ts`

> API POST /api/orders/{id}/payments

**Data flow:** components/orders/record-payment-dialog.tsx → POST /api/orders/{id}/payments → BusinessSettings, Order, OrderHistory and 1 more.

**Related files:**
- `lib/authz.ts`
- `lib/settings.ts`
- `components/orders/record-payment-dialog.tsx`
- `lib/order-finance.ts`

**Tables:** `BusinessSettings`, `Order`, `OrderHistory`, `PaymentInstallment`

---
