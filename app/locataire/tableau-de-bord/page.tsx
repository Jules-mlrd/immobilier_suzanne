import { Suspense } from "react"
import TenantDashboard from "./TenantDashboard"

export default function Page() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <TenantDashboard />
    </Suspense>
  )
}
