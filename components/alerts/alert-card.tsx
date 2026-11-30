'use client'
// @featuretrace:alerts — API client for PATCH /api/alerts/{id}/read, POST /api/alerts/{id}/dismiss
// Layer: frontend
// Data flow: browser → PATCH /api/alerts/{id}/read, POST /api/alerts/{id}/dismiss → Alert.
// Related: app/api/alerts/[id]/read/route.ts
//   app/api/alerts/[id]/dismiss/route.ts

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bell, AlertTriangle, Info, X, Clock } from 'lucide-react'
import { formatDateWith } from '@/lib/utils'
import { useSession } from 'next-auth/react'
import { hasPermission, type UserRole } from '@/lib/permissions'
import { alertItemKind } from '@/lib/alert-scope'

interface AlertCardProps {
  alert: {
    id: string
    type: string
    severity: string
    title: string
    message: string
    isRead: boolean
    relatedType: string | null
    relatedId: string | null
    createdAt: Date
  }
}

const severityConfig = {
  LOW: {
    icon: Info,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  MEDIUM: {
    icon: Bell,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
  },
  HIGH: {
    icon: AlertTriangle,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
  CRITICAL: {
    icon: AlertTriangle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
}

const typeLabels: Record<string, string> = {
  LOW_STOCK: 'Low Stock',
  CRITICAL_STOCK: 'Critical Stock',
  ORDER_DELAYED: 'Order Delayed',
  REORDER_REMINDER: 'Reorder',
  PAYMENT_REMINDER: 'Payment Reminder',
}

// @functionlens:fn-411d4ae0622f45d9
export function AlertCard({ alert }: AlertCardProps) {
  const router = useRouter()
  const { data: session } = useSession()
  // Read/dismiss change shared alert state, so they need manage_alerts (enforced by the API too)
  const canManageAlerts = !!session?.user?.role && hasPermission(session.user.role as UserRole, 'manage_alerts')
  const [isDismissing, setIsDismissing] = useState(false)
  const config = severityConfig[alert.severity as keyof typeof severityConfig]
  const Icon = config.icon

  const handleCardClick = async () => {
    // Mark as read
    if (!alert.isRead && canManageAlerts) {
      await fetch(`/api/alerts/${alert.id}/read`, {
        method: 'PATCH',
      })
    }

    // Navigate to related item
    const itemKind = alertItemKind(alert.relatedType)
    if (alert.relatedType === 'order' && alert.relatedId) {
      router.push(`/orders/${alert.relatedId}`)
    } else if (itemKind && alert.relatedId) {
      const section = itemKind === 'cloth' ? 'cloth' : 'accessories'
      router.push(alert.type === 'REORDER_REMINDER' ? `/inventory/${section}/${alert.relatedId}` : '/inventory')
    }
  }

  const handleDismiss = async (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card click
    setIsDismissing(true)

    try {
      await fetch(`/api/alerts/${alert.id}/dismiss`, {
        method: 'POST',
      })
      router.refresh()
    } catch (error) {
      console.error('Error dismissing alert:', error)
      setIsDismissing(false)
    }
  }

  const handleMarkAsRead = async (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card click

    try {
      await fetch(`/api/alerts/${alert.id}/read`, {
        method: 'PATCH',
      })
      router.refresh()
    } catch (error) {
      console.error('Error marking alert as read:', error)
    }
  }

  return (
    <Card
      onClick={handleCardClick}
      className={`border-l-4 ${config.border} ${
        !alert.isRead ? 'bg-white' : 'bg-slate-50'
      } cursor-pointer hover:shadow-md transition-shadow`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-2 rounded-full ${config.bg}`}>
              <Icon className={`h-5 w-5 ${config.color}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="text-base md:text-lg">
                  {alert.title}
                </CardTitle>
                {!alert.isRead && (
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                )}
              </div>
              <CardDescription className="text-sm">
                {typeLabels[alert.type] || alert.type}
              </CardDescription>
            </div>
          </div>
          {canManageAlerts && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              disabled={isDismissing}
              title="Dismiss for 24 hours"
            >
              {isDismissing ? (
                <Clock className="h-4 w-4 animate-spin" />
              ) : (
                <X className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-700 mb-3">{alert.message}</p>
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            {formatDateWith(alert.createdAt, {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </p>
          <div className="flex gap-2">
            {!alert.isRead && canManageAlerts && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAsRead}
              >
                Mark as Read
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
