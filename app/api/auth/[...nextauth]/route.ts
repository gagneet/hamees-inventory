// @featuretrace:auth — API GET, POST /api/auth/{nextauth}
// Layer: router
// Data flow: no static caller found → GET, POST /api/auth/{nextauth} → no store found.
// Related: none found

import { handlers } from '@/lib/auth'

export const { GET, POST } = handlers
