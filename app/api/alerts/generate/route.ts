// @featuretrace:alerts — API POST /api/alerts/generate
// Layer: router
// Data flow: no static caller found → POST /api/alerts/generate → AccessoryInventory, Alert, AuditLog and 6 more.
// Related: lib/reorder.ts
//   lib/generate-alerts.ts
//   lib/settings.ts
//   lib/audit.ts
//   lib/purchase-order-items.ts
// Table: AccessoryInventory, Alert, AuditLog, BusinessSettings, ClothInventory, Order, POItem, PurchaseOrder, SupplierPrice

import { NextResponse } from 'next/server'
import { requireAnyPermission } from '@/lib/api-permissions'
import { generateStockAlerts, cleanupOldAlerts } from '@/lib/generate-alerts'

// @functionlens:fn-df4589ee0681392b
/**
 * POST /api/alerts/generate
 * Manually trigger alert generation for low/critical stock and pending payments
 * Permission: manage_alerts
 */
export async function POST() {
  try {
    const { error } = await requireAnyPermission(['manage_alerts'])
    if (error) {
      return error
    }

    // Generate alerts
    const result = await generateStockAlerts()

    // Also cleanup old alerts
    const cleanupResult = await cleanupOldAlerts()

    return NextResponse.json({
      success: result.success,
      alertsCreated: result.alertsCreated,
      alertsResolved: result.alertsResolved,
      oldAlertsDeleted: cleanupResult.deletedCount,
      message: `Generated ${result.alertsCreated} new alerts, resolved ${result.alertsResolved} alerts, and cleaned up ${cleanupResult.deletedCount} old alerts`,
    })
  } catch (error) {
    console.error('Error in alert generation API:', error)
    return NextResponse.json(
      { error: 'Failed to generate alerts' },
      { status: 500 }
    )
  }
}
