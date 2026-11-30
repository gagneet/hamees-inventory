// @featuretrace:auth — API route permission helpers (requirePermission and friends)
// Layer: service
// Data flow: app/api route handler → requirePermission()/requireAnyPermission() → auth() → lib/permissions matrix.
// Related: lib/auth.ts

import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { hasPermission, hasAnyPermission, hasAllPermissions, type Permission, type UserRole } from '@/lib/permissions'

/**
 * Check if the current user has a specific permission
 * Returns user session if authorized, otherwise returns error response
 */
export async function requirePermission(permission: Permission) {
  const session = await auth()

  if (!session?.user) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }

  const userRole = session.user.role as UserRole

  if (!hasPermission(userRole, permission)) {
    return {
      error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    }
  }

  return { session, error: null }
}

/**
 * Check if the current user has any of the specified permissions
 */
export async function requireAnyPermission(permissions: Permission[]) {
  const session = await auth()

  if (!session?.user) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }

  const userRole = session.user.role as UserRole

  if (!hasAnyPermission(userRole, permissions)) {
    return {
      error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    }
  }

  return { session, error: null }
}

/**
 * Check that the current user has EVERY listed permission.
 * Use where one action really does two things — converting an enquiry creates a customer and
 * leads straight into creating an order, so it needs the permissions for both.
 */
export async function requireAllPermissions(permissions: Permission[]) {
  const session = await auth()

  if (!session?.user) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }

  const userRole = session.user.role as UserRole

  if (!hasAllPermissions(userRole, permissions)) {
    return {
      error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    }
  }

  return { session, error: null }
}

/**
 * Get current session or return error
 */
export async function requireAuth() {
  const session = await auth()

  if (!session?.user) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }

  return { session, error: null }
}
