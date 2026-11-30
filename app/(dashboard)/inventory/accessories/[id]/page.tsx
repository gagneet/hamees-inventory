// @featuretrace:inventory — page /inventory/accessories/{id}
// Layer: frontend
// Data flow: page /inventory/accessories/{id} → server getAppSettings, server onOrderFor, queries in this file → AccessoryInventory, BusinessSettings, POItem.
// Related: lib/purchase-order-items.ts
//   lib/settings.ts

import { auth } from '@/lib/auth'
import { notFound, redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { hasFinancialAccess } from '@/lib/field-acl'
import { getAppSettings } from '@/lib/settings'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Home, Package, ArrowLeft, ShoppingBag, AlertTriangle } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import DashboardLayout from '@/components/DashboardLayout'
import { hasPermission, type UserRole } from '@/lib/permissions'
import { AccessoryDetailEditButton } from '@/components/inventory/accessory-detail-edit-button'
import { onOrderFor } from '@/lib/purchase-order-items'
import { reorderSuggestion } from '@/lib/reorder'

async function getAccessoryDetails(id: string) {
  try {
    const accessory = await prisma.accessoryInventory.findUnique({
      where: { id },
    })

    return accessory
  } catch (error) {
    console.error('Error fetching accessory details:', error)
    return null
  }
}

// @functionlens:fn-65e1f372559be990
export default async function AccessoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  if (!session?.user) redirect('/login')
  await getAppSettings()

  const { id } = await params
  const accessory = await getAccessoryDetails(id)

  if (!accessory) notFound()

  const role = session.user.role as UserRole
  // Check if user can edit inventory
  const canEdit = hasPermission(role, 'manage_inventory')
  const showPricing = hasFinancialAccess(role, 'inventory')
  const canRaisePO = hasPermission(role, 'manage_purchase_orders')

  const totalValue = accessory.currentStock * accessory.pricePerUnit
  const { onOrder, awaitingApproval, openPurchaseOrders } = await onOrderFor(prisma, 'accessory', accessory.id)
  const reorder = reorderSuggestion({
    available: accessory.currentStock - accessory.reserved,
    onOrder,
    awaitingApproval,
    minimum: accessory.minimumStockUnits,
    reorderQuantity: accessory.reorderQuantity,
  })

  const getStockStatus = () => {
    if (accessory.currentStock <= 0) return { label: 'Out of Stock', variant: 'destructive' as const }
    if (accessory.currentStock < accessory.minimumStockUnits * 0.5) return { label: 'Critical', variant: 'destructive' as const }
    if (accessory.currentStock < accessory.minimumStockUnits) return { label: 'Low Stock', variant: 'default' as const }
    return { label: 'In Stock', variant: 'default' as const }
  }

  const status = getStockStatus()

  return (
    <DashboardLayout>
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">
              <Home className="h-4 w-4" />
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/inventory">Inventory</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{accessory.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/inventory">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">{accessory.name}</h1>
            <Badge variant="outline" className="mt-1">{accessory.type}</Badge>
          </div>
        </div>
        <AccessoryDetailEditButton accessoryId={accessory.id} canEdit={canEdit} />
      </div>

      {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Item Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Item Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Type</p>
                    <p className="font-semibold">{accessory.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Name</p>
                    <p className="font-semibold">{accessory.name}</p>
                  </div>
                  {accessory.color && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Color</p>
                      <p className="font-semibold">{accessory.color}</p>
                    </div>
                  )}
                  {accessory.sku && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-1">SKU</p>
                      <p className="font-mono text-sm">{accessory.sku}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Accessory Specifications (Phase 1) */}
            <Card>
              <CardHeader>
                <CardTitle>Accessory Specifications</CardTitle>
                <CardDescription>Technical details and characteristics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {accessory.colorCode && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Color Code</p>
                      <p className="font-semibold font-mono text-sm">{accessory.colorCode}</p>
                    </div>
                  )}
                  {accessory.material && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Material</p>
                      <p className="font-semibold">{accessory.material}</p>
                    </div>
                  )}
                  {accessory.finish && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Finish</p>
                      <p className="font-semibold">{accessory.finish}</p>
                    </div>
                  )}
                  {accessory.styleCategory && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Style Category</p>
                      <Badge variant="outline">{accessory.styleCategory}</Badge>
                    </div>
                  )}
                  {accessory.threadWeight && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Thread Weight</p>
                      <p className="font-semibold">{accessory.threadWeight}</p>
                    </div>
                  )}
                  {accessory.buttonSize && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Button Size</p>
                      <p className="font-semibold">{accessory.buttonSize}</p>
                    </div>
                  )}
                  {accessory.holePunchSize !== null && accessory.holePunchSize !== undefined && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Hole Count</p>
                      <p className="font-semibold">{accessory.holePunchSize} holes</p>
                    </div>
                  )}
                  {accessory.recommendedFor && accessory.recommendedFor.length > 0 && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-2">Recommended For</p>
                      <div className="flex flex-wrap gap-2">
                        {accessory.recommendedFor.map((garment: string) => (
                          <Badge key={garment} variant="secondary">{garment}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accessory Images */}
                {(accessory.productImage || accessory.closeUpImage) && (
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-slate-500 mb-3">Product Images</p>
                    <div className="grid grid-cols-2 gap-4">
                      {accessory.productImage && (
                        <div>
                          <p className="text-xs text-slate-500 mb-2">Product</p>
                          <img
                            src={accessory.productImage}
                            alt="Product"
                            className="w-full h-32 object-cover rounded border border-slate-300"
                          />
                        </div>
                      )}
                      {accessory.closeUpImage && (
                        <div>
                          <p className="text-xs text-slate-500 mb-2">Close-up</p>
                          <img
                            src={accessory.closeUpImage}
                            alt="Close-up"
                            className="w-full h-32 object-cover rounded border border-slate-300"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Usage Note */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Usage Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <ShoppingBag className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                  <p className="text-slate-600">
                    Accessory usage tracking in orders is coming soon!
                  </p>
                  <p className="text-sm text-slate-500 mt-2">
                    Currently, only cloth inventory is linked to orders.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stock & Pricing */}
          <div className="space-y-6">
            {/* Stock Information */}
            <Card>
              <CardHeader>
                <CardTitle>Stock Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-500">Status</span>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                  {canRaisePO && (reorder.needsReorder || accessory.currentStock < accessory.minimumStockUnits) && (
                    <Link
                      href={`/purchase-orders/new?itemType=ACCESSORY&itemId=${accessory.id}${
                        accessory.supplierId ? `&supplierId=${accessory.supplierId}` : ''
                      }${reorder.quantity > 0 ? `&quantity=${reorder.quantity}` : ''}`}
                    >
                      <Button variant="outline" size="sm" className="w-full mt-3 border-orange-500 text-orange-600 hover:bg-orange-50">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Create Purchase Order
                      </Button>
                    </Link>
                  )}
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600">Current Stock:</span>
                    <span className="font-semibold">{accessory.currentStock} units</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-slate-600">Minimum:</span>
                    <span className="font-semibold">{accessory.minimumStockUnits} units</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-slate-600">On order:</span>
                    <span className="font-semibold text-blue-600">{onOrder} units</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-slate-600">Reorder quantity:</span>
                    <span className="font-semibold">
                      {accessory.reorderQuantity ? `${accessory.reorderQuantity} units` : 'Top up to 2× minimum'}
                    </span>
                  </div>
                  {reorder.needsReorder && reorder.quantity > 0 && (
                    <p className="mt-2 text-sm text-orange-600">Suggested reorder: {reorder.quantity} units</p>
                  )}
                  {openPurchaseOrders.length > 0 && (
                    <ul className="mt-2 space-y-1 text-sm">
                      {openPurchaseOrders.map((po) => (
                        <li key={po.id} className="flex justify-between">
                          <Link href={`/purchase-orders/${po.id}`} className="text-blue-600 hover:underline">
                            {po.poNumber}
                          </Link>
                          <span className="text-slate-500">{po.outstanding} units outstanding</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Pricing Information */}
            {showPricing && (
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Price per Unit:</span>
                  <span className="font-semibold text-lg">{formatCurrency(accessory.pricePerUnit)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t">
                  <span className="text-slate-600">Total Value:</span>
                  <span className="font-semibold text-lg text-primary">
                    {formatCurrency(totalValue)}
                  </span>
                </div>
              </CardContent>
            </Card>
            )}

            {/* Supplier Information */}
            {accessory.supplier && (
              <Card>
                <CardHeader>
                  <CardTitle>Supplier</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{accessory.supplier}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
    </DashboardLayout>
  )
}
