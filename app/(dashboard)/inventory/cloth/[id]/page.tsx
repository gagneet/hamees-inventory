// @featuretrace:inventory — page /inventory/cloth/{id}
// Layer: frontend
// Data flow: page /inventory/cloth/{id} → server getAppSettings, server onOrderFor, queries in this file → BusinessSettings, ClothInventory, POItem.
// Related: lib/purchase-order-items.ts
//   lib/settings.ts

import { auth } from '@/lib/auth'
import { notFound, redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { actorFromSession, orderItemScope, type Actor } from '@/lib/authz'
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
import { formatCurrency, formatDate } from '@/lib/utils'
import DashboardLayout from '@/components/DashboardLayout'
import { hasPermission, type UserRole } from '@/lib/permissions'
import { ClothDetailEditButton } from '@/components/inventory/cloth-detail-edit-button'
import { PhoneText } from '@/components/ui/phone-input'
import { onOrderFor } from '@/lib/purchase-order-items'
import { reorderSuggestion } from '@/lib/reorder'

type ClothDetails = NonNullable<Awaited<ReturnType<typeof getClothDetails>>>
type OrderItem = ClothDetails['orderItems'][number]

async function getClothDetails(id: string, actor: Actor) {
  try {
    const cloth = await prisma.clothInventory.findUnique({
      where: { id },
      include: {
        supplierRel: {
          select: {
            name: true,
            contactPerson: true,
            phone: true,
          },
        },
        orderItems: {
          // Usage history lists customers/orders: scoped roles only see their own work
          where: orderItemScope(actor),
          include: {
            order: {
              include: {
                customer: {
                  select: {
                    name: true,
                    phone: true,
                  },
                },
              },
            },
            garmentPattern: {
              select: {
                name: true,
              },
            },
          },
          orderBy: {
            order: {
              createdAt: 'desc',
            },
          },
        },
      },
    })

    return cloth
  } catch (error) {
    console.error('Error fetching cloth details:', error)
    return null
  }
}

// @functionlens:fn-05fa044916c646a8
export default async function ClothDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  const actor = actorFromSession(session)
  if (!session?.user || !actor) redirect('/login')
  await getAppSettings()

  const { id } = await params
  const cloth = await getClothDetails(id, actor)

  if (!cloth) notFound()

  const role = session.user.role as UserRole
  // Check if user can edit inventory
  const canEdit = hasPermission(role, 'manage_inventory')
  const showPricing = hasFinancialAccess(role, 'inventory')
  const canRaisePO = hasPermission(role, 'manage_purchase_orders')

  const available = cloth.currentStock - cloth.reserved
  const totalValue = cloth.currentStock * cloth.pricePerMeter
  const { onOrder, awaitingApproval, openPurchaseOrders } = await onOrderFor(prisma, 'cloth', cloth.id)
  const reorder = reorderSuggestion({
    available,
    onOrder,
    awaitingApproval,
    minimum: cloth.minimumStockMeters,
    reorderQuantity: cloth.reorderQuantity,
  })

  const getStockStatus = () => {
    if (available <= 0) return { label: 'Out of Stock', variant: 'destructive' as const }
    if (available < cloth.minimumStockMeters * 0.5) return { label: 'Critical', variant: 'destructive' as const }
    if (available < cloth.minimumStockMeters) return { label: 'Low Stock', variant: 'default' as const }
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
            <BreadcrumbPage>{cloth.name}</BreadcrumbPage>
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
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">{cloth.name}</h1>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-mono">{cloth.sku}</p>
          </div>
        </div>
        <ClothDetailEditButton clothId={cloth.id} canEdit={canEdit} />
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
                    <p className="font-semibold">{cloth.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Brand</p>
                    <p className="font-semibold">{cloth.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Color</p>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded border border-slate-300"
                        style={{ backgroundColor: cloth.colorHex }}
                      />
                      <span className="font-semibold">{cloth.color}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Pattern</p>
                    <p className="font-semibold">{cloth.pattern}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Quality</p>
                    <p className="font-semibold">{cloth.quality}</p>
                  </div>
                  {cloth.location && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Location</p>
                      <p className="font-semibold">{cloth.location}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Fabric Specifications (Phase 1) */}
            <Card>
              <CardHeader>
                <CardTitle>Fabric Specifications</CardTitle>
                <CardDescription>Technical details and composition</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cloth.fabricComposition && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-1">Fabric Composition</p>
                      <p className="font-semibold">{cloth.fabricComposition}</p>
                    </div>
                  )}
                  {cloth.gsm && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">GSM (Weight)</p>
                      <p className="font-semibold">{cloth.gsm} g/m²</p>
                    </div>
                  )}
                  {cloth.threadCount && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Thread Count</p>
                      <p className="font-semibold">{cloth.threadCount} TPI</p>
                    </div>
                  )}
                  {cloth.weaveType && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Weave Type</p>
                      <p className="font-semibold">{cloth.weaveType}</p>
                    </div>
                  )}
                  {cloth.fabricWidth && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Fabric Width</p>
                      <p className="font-semibold">{cloth.fabricWidth}</p>
                    </div>
                  )}
                  {cloth.shrinkagePercent !== null && cloth.shrinkagePercent !== undefined && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Shrinkage</p>
                      <p className="font-semibold">{cloth.shrinkagePercent}%</p>
                    </div>
                  )}
                  {cloth.colorFastness && (
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Color Fastness</p>
                      <Badge variant={
                        cloth.colorFastness === 'Excellent' ? 'default' :
                        cloth.colorFastness === 'Good' ? 'outline' : 'destructive'
                      }>
                        {cloth.colorFastness}
                      </Badge>
                    </div>
                  )}
                  {cloth.seasonSuitability && cloth.seasonSuitability.length > 0 && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-2">Season Suitability</p>
                      <div className="flex flex-wrap gap-2">
                        {cloth.seasonSuitability.map((season: string) => (
                          <Badge key={season} variant="outline">{season}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {cloth.occasionType && cloth.occasionType.length > 0 && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-2">Occasion Type</p>
                      <div className="flex flex-wrap gap-2">
                        {cloth.occasionType.map((occasion: string) => (
                          <Badge key={occasion} variant="secondary">{occasion}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {cloth.careInstructions && (
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-sm text-slate-500 mb-1">Care Instructions</p>
                      <p className="text-sm text-slate-700">{cloth.careInstructions}</p>
                    </div>
                  )}
                </div>

                {/* Fabric Images */}
                {(cloth.swatchImage || cloth.textureImage) && (
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-slate-500 mb-3">Fabric Images</p>
                    <div className="grid grid-cols-2 gap-4">
                      {cloth.swatchImage && (
                        <div>
                          <p className="text-xs text-slate-500 mb-2">Swatch</p>
                          <img
                            src={cloth.swatchImage}
                            alt="Fabric Swatch"
                            className="w-full h-32 object-cover rounded border border-slate-300"
                          />
                        </div>
                      )}
                      {cloth.textureImage && (
                        <div>
                          <p className="text-xs text-slate-500 mb-2">Texture</p>
                          <img
                            src={cloth.textureImage}
                            alt="Fabric Texture"
                            className="w-full h-32 object-cover rounded border border-slate-300"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Related Orders */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      Related Orders
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {cloth.orderItems.length} order{cloth.orderItems.length !== 1 ? 's' : ''} using this fabric
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {cloth.orderItems.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-500">No orders using this fabric yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cloth.orderItems.map((item: OrderItem) => (
                      <Link key={item.id} href={`/orders/${item.order.id}`}>
                        <div className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold text-slate-900">
                                {item.order.orderNumber}
                              </p>
                              <p className="text-sm text-slate-600">
                                {item.order.customer.name}
                              </p>
                            </div>
                            <Badge
                              variant={
                                item.order.status === 'DELIVERED'
                                  ? 'default'
                                  : item.order.status === 'CANCELLED'
                                  ? 'destructive'
                                  : 'outline'
                              }
                            >
                              {item.order.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-4">
                              <span className="text-slate-600">
                                {item.garmentPattern.name}
                              </span>
                              <span className="text-slate-600">
                                Qty: {item.quantityOrdered}
                              </span>
                              <span className="text-slate-600">
                                {(item.actualMetersUsed || item.estimatedMeters).toFixed(2)}m used
                              </span>
                            </div>
                            <span className="text-slate-500 text-xs">
                              {formatDate(item.order.createdAt)}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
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
                  {canRaisePO && (reorder.needsReorder || available < cloth.minimumStockMeters) && (
                    <Link
                      href={`/purchase-orders/new?itemType=CLOTH&itemId=${cloth.id}${
                        cloth.supplierId ? `&supplierId=${cloth.supplierId}` : ''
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
                    <span className="text-slate-600">Total Stock:</span>
                    <span className="font-semibold">{cloth.currentStock.toFixed(2)}m</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600">Reserved:</span>
                    <span className="font-semibold text-orange-600">{cloth.reserved.toFixed(2)}m</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600">Available:</span>
                    <span className="font-semibold text-green-600">{available.toFixed(2)}m</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-slate-600">Minimum:</span>
                    <span className="font-semibold">{cloth.minimumStockMeters.toFixed(2)}m</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-slate-600">On order:</span>
                    <span className="font-semibold text-blue-600">{onOrder.toFixed(2)}m</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-slate-600">Reorder quantity:</span>
                    <span className="font-semibold">
                      {cloth.reorderQuantity ? `${cloth.reorderQuantity.toFixed(2)}m` : 'Top up to 2× minimum'}
                    </span>
                  </div>
                  {reorder.needsReorder && reorder.quantity > 0 && (
                    <p className="mt-2 text-sm text-orange-600">Suggested reorder: {reorder.quantity}m</p>
                  )}
                  {openPurchaseOrders.length > 0 && (
                    <ul className="mt-2 space-y-1 text-sm">
                      {openPurchaseOrders.map((po) => (
                        <li key={po.id} className="flex justify-between">
                          <Link href={`/purchase-orders/${po.id}`} className="text-blue-600 hover:underline">
                            {po.poNumber}
                          </Link>
                          <span className="text-slate-500">{po.outstanding}m outstanding</span>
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
                  <span className="text-slate-600">Price per Meter:</span>
                  <span className="font-semibold text-lg">{formatCurrency(cloth.pricePerMeter)}</span>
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
            {cloth.supplierRel && (
              <Card>
                <CardHeader>
                  <CardTitle>Supplier</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <p className="font-semibold text-slate-900">{cloth.supplierRel.name}</p>
                  </div>
                  {cloth.supplierRel.contactPerson && (
                    <div>
                      <p className="text-sm text-slate-500">Contact Person</p>
                      <p className="text-sm">{cloth.supplierRel.contactPerson}</p>
                    </div>
                  )}
                  {cloth.supplierRel.phone && (
                    <div>
                      <p className="text-sm text-slate-500">Phone</p>
                      <p className="text-sm"><PhoneText value={cloth.supplierRel.phone} /></p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
    </DashboardLayout>
  )
}
