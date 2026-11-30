# FeatureTrace Tour: `whatsapp`

> **Auto-generated** by `repolens featuretrace map` from `@featuretrace:whatsapp` markers.
> Edit the markers in source files; re-run to refresh this tour.

---

## Quick Reference

| Aspect | Detail |
|--------|--------|
| PostgreSQL tables (Prisma models) | `Customer`, `Order`, `WhatsAppMessage`, `WhatsAppTemplate` |
| Files in chain | 5 |

---

## Step-by-Step Walkthrough

### 🖥 Frontend Layer

**Step 1** — `components/orders/send-whatsapp-button.tsx`

> API client for POST /api/whatsapp/send

**Data flow:** browser → POST /api/whatsapp/send → Customer, Order.

**Related files:**
- `app/api/whatsapp/send/route.ts`

---

### 🔌 Router Layer

**Step 2** — `app/api/whatsapp/history/route.ts`

> API GET /api/whatsapp/history

**Data flow:** no static caller found → GET /api/whatsapp/history → WhatsAppMessage.

**Related files:**
- `lib/authz.ts`

**Tables:** `WhatsAppMessage`

---

**Step 3** — `app/api/whatsapp/send/route.ts`

> API POST /api/whatsapp/send

**Data flow:** components/orders/send-whatsapp-button.tsx → POST /api/whatsapp/send → Customer, Order.

**Related files:**
- `lib/authz.ts`
- `components/orders/send-whatsapp-button.tsx`

**Tables:** `Customer`, `Order`

---

**Step 4** — `app/api/whatsapp/templates/route.ts`

> API GET, POST /api/whatsapp/templates

**Data flow:** no static caller found → GET, POST /api/whatsapp/templates → WhatsAppTemplate.

**Tables:** `WhatsAppTemplate`

---

### ⚙️ Service Layer

**Step 5** — `lib/whatsapp/whatsapp-service.ts`

> WhatsApp notification service

**Data flow:** order/alert routes → whatsappService → getAppSettings, queries in this file → BusinessSettings, ClothInventory, Order and 3 more.

**Related files:**
- `lib/settings.ts`

---
