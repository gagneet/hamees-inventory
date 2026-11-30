// @featuretrace:production — API client for POST /api/production/assign
// Layer: frontend
// Data flow: browser → POST /api/production/assign → AuditLog, OrderHistory, OrderItem and 1 more.
// Related: app/api/production/assign/route.ts

// @functionlens:fn-89963ec4e2952c3f
/**
 * Client helper for POST /api/production/assign (bulk tailor assignment).
 */

export async function assignItems(orderItemIds: string[], tailorId: string | null): Promise<{ updated: number }> {
  const res = await fetch('/api/production/assign', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ orderItemIds, tailorId }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Failed to assign tailor')
  return data
}
