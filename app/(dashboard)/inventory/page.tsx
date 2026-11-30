// @featuretrace:inventory — page /inventory
// Layer: frontend
// Data flow: page /inventory → no served API call or server function found.
// Related: none found

import DashboardLayout from "@/components/DashboardLayout"
import InventoryPageClient from "@/components/InventoryPageClient"

// @functionlens:fn-446702867500de8e
export default async function InventoryPage() {
  return (
    <DashboardLayout>
      <InventoryPageClient />
    </DashboardLayout>
  )
}
