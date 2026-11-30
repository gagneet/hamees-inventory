# FeatureTrace Tour: `tracking`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:tracking` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `BusinessSettings`, `Order` |
| Files in chain | 3 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `app/track/[token]/page.tsx`

> page /track/{token}

**Data flow:** page /track/{token} → server getAppSettings, queries in this file → BusinessSettings, Order.

**Related files:**
- `lib/settings.ts`

---

### 🔌 Router Layer

**Step 2** — `app/api/public/track-request/route.ts`

> API POST /api/public/track-request

**Data flow:** no static caller found → POST /api/public/track-request → BusinessSettings, Order.

**Related files:**
- `lib/settings.ts`

**Tables:** `BusinessSettings`, `Order`

---

### ⚙️ Service Layer

**Step 3** — `lib/order-tracking.ts`

> signed, short-lived order-tracking tokens

**Data flow:** POST /api/public/track-request → trackingUrl() → WhatsApp link → /track/[token] → verify token.

**Related files:**
- `app/api/public/track-request/route.ts`
- `app/track/[token]/page.tsx`

---
