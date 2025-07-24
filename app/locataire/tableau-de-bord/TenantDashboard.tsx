"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  CreditCard,
  FileText,
  Settings,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  LogOut,
  Phone,
  Mail,
  Calendar,
  Euro,
  Wrench,
  User,
  MapPin,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  type Tenant,
  type Payment,
  type Document,
  type Maintenance,
  getPaymentsByTenantId,
  getDocumentsByTenantId,
  getMaintenanceByTenantId,
} from "@/lib/tenant-data"
import AnimatedSection from "@/components/animated-section"
import ScrollToTop from "@/components/scroll-to-top"

export default function TenantDashboard() {
  const [tenant, setTenant] = useState<Tenant | null>(null)
  const [payments, setPayments] = useState<Payment[]>([])
  const [documents, setDocuments] = useState<Document[]>([])
  const [maintenance, setMaintenance] = useState<Maintenance[]>([])
  const router = useRouter()

  useEffect(() => {
    // Récupérer les informations du locataire depuis le localStorage
    const storedTenant = localStorage.getItem("tenant")
    if (storedTenant) {
      const tenantData = JSON.parse(storedTenant)
      setTenant(tenantData)
      setPayments(getPaymentsByTenantId(tenantData.id))
      setDocuments(getDocumentsByTenantId(tenantData.id))
      setMaintenance(getMaintenanceByTenantId(tenantData.id))
    } else {
      router.push("/locataire/connexion")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("tenant")
    router.push("/locataire/connexion")
  }

  const getPaymentStatusBadge = (status: Payment["status"]) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Payé</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">En attente</Badge>
      case "overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">En retard</Badge>
    }
  }

  const getMaintenanceStatusBadge = (status: Maintenance["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">En attente</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">En cours</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Terminé</Badge>
    }
  }

  const getPriorityBadge = (priority: Maintenance["priority"]) => {
    switch (priority) {
      case "low":
        return (
          <Badge variant="outline" className="text-green-600 border-green-600">
            Faible
          </Badge>
        )
      case "medium":
        return (
          <Badge variant="outline" className="text-yellow-600 border-yellow-600">
            Moyenne
          </Badge>
        )
      case "high":
        return (
          <Badge variant="outline" className="text-red-600 border-red-600">
            Élevée
          </Badge>
        )
    }
  }

  if (!tenant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  const overduePayments = payments.filter((p) => p.status === "overdue").length
  const pendingPayments = payments.filter((p) => p.status === "pending").length

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50 page-transition">
        {/* ... tout le JSX du dashboard ... */}
        {/* ... existing code ... */}
      </div>
    </>
  )
} 