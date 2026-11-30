# FeatureTrace Tour: `expenses`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:expenses` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `BusinessSettings`, `Expense`, `Order`, `StockMovement` |
| Files in chain | 3 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/expenses/page.tsx`

> page /expenses

**Data flow:** page /expenses → DELETE /api/expenses/{id}, PATCH /api/expenses/{id}, POST /api/expenses → Expense.

**Related files:**
- `app/api/expenses/[id]/route.ts`
- `app/api/expenses/route.ts`

---

### 🔌 Router Layer

**Step 2** — `app/api/expenses/[id]/route.ts`

> API GET, PATCH, DELETE /api/expenses/{id}

**Data flow:** page /expenses → GET, PATCH, DELETE /api/expenses/{id} → Expense.

**Related files:**
- `app/(dashboard)/expenses/page.tsx`

**Tables:** `Expense`

---

**Step 3** — `app/api/expenses/route.ts`

> API GET, POST /api/expenses

**Data flow:** page /expenses → GET, POST /api/expenses → BusinessSettings, Expense, Order and 1 more.

**Related files:**
- `lib/settings.ts`
- `app/(dashboard)/expenses/page.tsx`

**Tables:** `BusinessSettings`, `Expense`, `Order`, `StockMovement`

---
