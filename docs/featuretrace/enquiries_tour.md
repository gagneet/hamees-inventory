# FeatureTrace Tour: `enquiries`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:enquiries` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `BusinessSettings`, `Customer`, `CustomerEnquiry` |
| Files in chain | 7 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/(dashboard)/enquiries/page.tsx`

> page /enquiries

**Data flow:** page /enquiries → GET /api/enquiries, PATCH /api/enquiries/{id}, POST /api/enquiries/{id}/convert → BusinessSettings, Customer, CustomerEnquiry.

**Related files:**
- `app/api/enquiries/[id]/convert/route.ts`
- `app/api/enquiries/[id]/route.ts`
- `app/api/enquiries/route.ts`

---

**Step 2** — `app/order/page.tsx`

> page /order

**Data flow:** page /order → server getAppSettings, queries in this file → BusinessSettings, GarmentPattern.

**Related files:**
- `lib/settings.ts`

---

**Step 3** — `components/public/enquiry-form.tsx`

> API client for POST /api/public/enquiries

**Data flow:** browser → POST /api/public/enquiries → BusinessSettings, CustomerEnquiry.

**Related files:**
- `app/api/public/enquiries/route.ts`

---

### 🔌 Router Layer

**Step 4** — `app/api/enquiries/[id]/convert/route.ts`

> API POST /api/enquiries/{id}/convert

**Data flow:** page /enquiries → POST /api/enquiries/{id}/convert → BusinessSettings, Customer, CustomerEnquiry.

**Related files:**
- `lib/phone-lookup.ts`
- `lib/settings.ts`
- `app/(dashboard)/enquiries/page.tsx`

**Tables:** `BusinessSettings`, `Customer`, `CustomerEnquiry`

---

**Step 5** — `app/api/enquiries/[id]/route.ts`

> API PATCH /api/enquiries/{id}

**Data flow:** page /enquiries → PATCH /api/enquiries/{id} → CustomerEnquiry.

**Related files:**
- `app/(dashboard)/enquiries/page.tsx`
- `lib/authz.ts`

**Tables:** `CustomerEnquiry`

---

**Step 6** — `app/api/enquiries/route.ts`

> API GET /api/enquiries

**Data flow:** page /enquiries → GET /api/enquiries → CustomerEnquiry.

**Related files:**
- `app/(dashboard)/enquiries/page.tsx`

**Tables:** `CustomerEnquiry`

---

**Step 7** — `app/api/public/enquiries/route.ts`

> API POST /api/public/enquiries

**Data flow:** components/public/enquiry-form.tsx → POST /api/public/enquiries → BusinessSettings, CustomerEnquiry.

**Related files:**
- `lib/settings.ts`
- `components/public/enquiry-form.tsx`

**Tables:** `BusinessSettings`, `CustomerEnquiry`

---
