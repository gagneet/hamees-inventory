import { describe, it, expect, vi } from 'vitest'

const authSignOut = vi.fn()
vi.mock('@/lib/auth', () => ({ signOut: (...args: unknown[]) => authSignOut(...args) }))

const { redirect } = await import('next/navigation')
const { signOut } = await import('@/lib/actions')

describe('signOut server action', () => {
  it('lets the auth library redirect through instead of treating it as a failure', async () => {
    // Auth.js finishes signOut({ redirectTo }) by throwing Next's redirect signal
    authSignOut.mockImplementation(() => redirect('/login'))
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})

    const thrown = await signOut().catch((e: unknown) => e)

    expect((thrown as { digest?: string }).digest).toMatch(/^NEXT_REDIRECT;.*;\/login;/)
    expect(errorLog).not.toHaveBeenCalled()
    errorLog.mockRestore()
  })

  it('sends a real failure to /login?error=signout', async () => {
    authSignOut.mockRejectedValue(new Error('db down'))
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})

    const thrown = await signOut().catch((e: unknown) => e)

    expect((thrown as { digest?: string }).digest).toMatch(/;\/login\?error=signout;/)
    expect(errorLog).toHaveBeenCalled()
    errorLog.mockRestore()
  })
})
