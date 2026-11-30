// @featuretrace:bulk-upload — API GET /api/bulk-upload/download-template
// Layer: router
// Data flow: page /bulk-upload → GET /api/bulk-upload/download-template → AccessoryInventory, Alert, ClothInventory and 16 more.
// Related: lib/excel-export.ts
//   app/(dashboard)/bulk-upload/page.tsx
// Table: AccessoryInventory, Alert, ClothInventory, Customer, DesignUpload, Expense, GarmentAccessory, GarmentPattern, Measurement, Order, OrderHistory, OrderItem, POItem, PaymentInstallment, PurchaseOrder, StockMovement, Supplier, SupplierPrice, User

import { NextResponse } from 'next/server'
import { requirePermission } from '@/lib/api-permissions'
import { prisma } from '@/lib/db'
import { buildExportWorkbook } from '@/lib/excel-export'

// @functionlens:fn-255bafa2dfcbee9b
/**
 * GET /api/bulk-upload/download-template
 * Generate and download Excel template with current data.
 * Built in memory per request — nothing is written to disk, so no export file with
 * customer data is left behind and concurrent downloads can't serve each other's file.
 */
export async function GET() {
  try {
    const { error } = await requirePermission('bulk_upload')
    if (error) return error

    const buffer = await buildExportWorkbook(prisma)
    const filename = `hamees-inventory-export-${new Date().toISOString().split('T')[0]}.xlsx`

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error('Template download error:', error)
    return NextResponse.json({ error: 'Failed to generate template' }, { status: 500 })
  }
}
