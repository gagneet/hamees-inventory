// @featuretrace:production — page /production
// Layer: frontend
// Data flow: page /production → no served API call or server function found.
// Related: none found

import { redirect } from 'next/navigation'

// /production has no content of its own — the tailor workload view is the section's landing page
// @functionlens:fn-1f5405f7af576106
export default function ProductionIndexPage() {
  redirect('/production/tailors')
}
