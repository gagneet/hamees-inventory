'use client'
// @featuretrace:customers — page /customers
// Layer: frontend
// Data flow: page /customers → GET /api/customers → BusinessSettings, Customer.
// Related: app/api/customers/route.ts

/**
 * @featuretrace Customer List
 * @page /customers
 * @permission view_customers
 * @description Client-rendered searchable grid of all customers. Supports text search
 *   by name, email, or phone (debounced, server-side via /api/customers) with pagination.
 *
 * @calls GET /api/customers — paginated customer list with order counts, last measurement date
 * @renders Customer cards in a responsive grid (name, phone, email, city, order counts)
 * @actions Add Customer (manage_customers) | View Detail (click card)
 */

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Users, Plus, Search, Phone, Mail, MapPin, Home, Package, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { PermissionGuard } from '@/components/auth/permission-guard'
import DashboardLayout from '@/components/DashboardLayout'
import { Pagination } from '@/components/ui/pagination'
import { CustomerOrdersDialog } from '@/components/customers/customer-orders-dialog'
import { formatDate } from '@/lib/utils'
import { PhoneText } from '@/components/ui/phone-input'

interface CustomerSummary {
  id: string
  name: string
  phone: string
  email?: string | null
  city?: string | null
  customerType?: string | null
  measurements?: Array<{
    id: string
    createdAt: string
  }>
  orders?: Array<{
    id: string
    orderNumber: string
    status: string
    totalAmount: number
    deliveryDate: Date
    createdAt: Date
    _count: {
      items: number
    }
  }>
  _count?: {
    orders?: number
  }
}

// @functionlens:fn-7d9f4e2a8a23d4d6
export default function CustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<CustomerSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(15)
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Fetch customers
  useEffect(() => {
    async function fetchCustomers() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (debouncedSearch) {
          params.append('search', debouncedSearch)
        }

        // Add pagination params
        params.append('page', currentPage.toString())
        params.append('limit', pageSize.toString())

        const response = await fetch(`/api/customers?${params.toString()}`)
        const data = await response.json()

        if (data.customers) {
          setCustomers(data.customers)
        }
        if (data.pagination) {
          setTotalItems(data.pagination.totalItems)
          setTotalPages(data.pagination.totalPages)
        }
      } catch (error) {
        console.error('Error fetching customers:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [debouncedSearch, currentPage, pageSize])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePageSizeChange = (size: number) => {
    setPageSize(size)
    setCurrentPage(1) // Reset to first page when changing page size
  }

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
            <BreadcrumbPage>Customers</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Customers</h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">{totalItems} total customers</p>
        </div>
        <PermissionGuard permission="manage_customers">
          <Link href="/customers/new">
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Customer</span>
            </Button>
          </Link>
        </PermissionGuard>
      </div>

      {/* Main Content */}
        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search customers by name, email, or phone..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Customer List */}
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-36" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                    <Skeleton className="h-10 w-10 rounded-full" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-44" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : customers.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {searchTerm ? 'No customers found' : 'No customers yet'}
              </h3>
              <p className="text-slate-600 mb-4">
                {searchTerm ? 'Try adjusting your search' : 'Get started by adding your first customer'}
              </p>
              {!searchTerm && (
                <PermissionGuard permission="manage_customers">
                  <Link href="/customers/new">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Customer
                    </Button>
                  </Link>
                </PermissionGuard>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {customers.map((customer) => (
              <Card
                key={customer.id}
                className="hover:shadow-lg transition-shadow cursor-pointer h-full"
                onClick={() => router.push(`/customers/${customer.id}`)}
              >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {customer.name}
                          {customer.customerType === 'B2B' && (
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-amber-400 text-amber-700 bg-amber-50">B2B</Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {customer._count?.orders || 0} orders
                        </CardDescription>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="h-4 w-4" />
                        <span><PhoneText value={customer.phone} /></span>
                      </div>
                      {customer.email && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail className="h-4 w-4" />
                          <span className="truncate">{customer.email}</span>
                        </div>
                      )}
                      {customer.city && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <MapPin className="h-4 w-4" />
                          <span>{customer.city}</span>
                        </div>
                      )}
                    </div>

                    {customer.measurements && customer.measurements.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <p className="text-xs text-slate-500">
                          Last measured: {formatDate(customer.measurements[0].createdAt)}
                        </p>
                      </div>
                    )}

                     {customer.orders && customer.orders.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                        <CustomerOrdersDialog
                          customerName={customer.name}
                          orders={customer.orders}
                          type="delivered"
                          trigger={
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center justify-between text-xs hover:bg-slate-50 p-2 rounded cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 text-slate-600">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>Orders Delivered</span>
                              </div>
                              <span className="font-semibold text-green-700">
                                {customer.orders.filter((order) => order.status === 'DELIVERED').length}
                              </span>
                            </div>
                          }
                        />
                        <CustomerOrdersDialog
                          customerName={customer.name}
                          orders={customer.orders}
                          type="inprogress"
                          trigger={
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center justify-between text-xs hover:bg-slate-50 p-2 rounded cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 text-slate-600">
                                <Package className="h-4 w-4 text-blue-600" />
                                <span>Orders In Progress</span>
                              </div>
                              <span className="font-semibold text-blue-700">
                                {customer.orders.filter((order) => order.status !== 'DELIVERED' && order.status !== 'CANCELLED').length}
                              </span>
                            </div>
                          }
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && customers.length > 0 && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={totalItems}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        )}
    </DashboardLayout>
  )
}
