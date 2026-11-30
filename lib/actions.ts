'use server'

import { signOut as signOutFromAuth } from '@/lib/auth'
import { redirect, unstable_rethrow } from 'next/navigation'

/**
 * Server action that signs out the current user.
 *
 * On success, it delegates to the underlying auth library's `signOutFromAuth`
 * function, which redirects the user to the staff login (`/login`) using the
 * `redirectTo` option — the root path is the public marketing site.
 *
 * `signOutFromAuth` ends by throwing Next's redirect signal; `unstable_rethrow` passes that
 * (and any other framework signal) through. Catching it used to log every successful sign-out
 * as a failure and send the user to `/login?error=signout`.
 *
 * If a real error occurs during sign-out, it is logged to the server console and the user is
 * redirected to `/login?error=signout`, where the login page says the sign-out may not have
 * completed.
 *
 * This function is intended to be called from client components and manages
 * navigation via redirects instead of propagating errors to the caller.
 *
 * @returns {Promise<void>} A promise that resolves after initiating the
 * sign-out and any resulting redirect.
 */
export async function signOut() {
  try {
    await signOutFromAuth({ redirectTo: '/login' })
  } catch (error) {
    unstable_rethrow(error)
    console.error('Failed to sign out:', error)
    redirect('/login?error=signout')
  }
}
