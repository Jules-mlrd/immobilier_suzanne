"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { Users, Home, Euro, TrendingUp, AlertTriangle, Wrench, Eye, LogOut, Building } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  getDashboardStats,
  getTenantsWithPaymentStatus,
  getMaintenanceWithTenantInfo,
  getPaymentsWithTenantInfo,
  revenueData,
} from "@/lib/admin-data"
import AnimatedSection from "@/components/animated-section"

export default function AdminDashboard() {
  const [admin, setAdmin] = useState<any>(null)
  const router = useRouter()

  const stats = getDashboardStats()
  const tenantsData = getTenantsWithPaymentStatus()
  const maintenanceData = getMaintenanceWithTenantInfo()
  const paymentsData = getPaymentsWithTenantInfo()

  // Données pour les graphiques
  const occupancyData = [
    { month: "Jan", occupied: 85, vacant: 15 },
    { month: "Fév", occupied: 90, vacant: 10 },
    { month: "Mar", occupied: 88, vacant: 12 },
    { month: "Avr", occupied: 92, vacant: 8 },
    { month: "Mai", occupied: 87, vacant: 13 },
    { month: "Jun", occupied: 95, vacant: 5 },
  ]

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/connexion")
      return
    }
    setAdmin(JSON.parse(adminData))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("admin")
    router.push("/")
  }

  if (!admin) {
    return <div>Chargement...</div>
  }

  // Locataires avec retards de paiement
  const overdueTenantsCount = tenantsData.filter((t) => t.overduePayments > 0).length
  // Demandes de maintenance en attente
  const pendingMaintenanceCount = maintenanceData.filter((m) => m.status === "pending").length

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">Dashboard Administrateur</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <AnimatedSection className="mb-8">
          <div className="bg-gradient-to-r from-black to-gray-800 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">Bienvenue, {admin.name}</h2>
            <p className="text-gray-300">Voici un aperçu de votre portefeuille immobilier aujourd'hui.</p>
          </div>
        </AnimatedSection>

        {/* Alerts */}
        {(overdueTenantsCount > 0 || pendingMaintenanceCount > 0) && (
          <AnimatedSection className="mb-8 space-y-4">
            {overdueTenantsCount > 0 && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>{overdueTenantsCount}</strong> locataire(s) ont des paiements en retard.{" "}
                  <Link href="/admin/locataires" className="underline font-medium">
                    Voir les détails
                  </Link>
                </AlertDescription>
              </Alert>
            )}
            {pendingMaintenanceCount > 0 && (
              <Alert className="border-yellow-200 bg-yellow-50">
                <Wrench className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <strong>{pendingMaintenanceCount}</strong> demande(s) de maintenance en attente.{" "}
                  <Link href="/admin/maintenance" className="underline font-medium">
                    Voir les demandes
                  </Link>
                </AlertDescription>
              </Alert>
            )}
          </AnimatedSection>
        )}

        {/* Key Metrics */}
        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" stagger>
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Propriétés</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalProperties}</p>
                  <p className="text-xs text-green-600">+2 ce mois</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Locataires</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalTenants}</p>
                  <p className="text-xs text-green-600">{stats.activeTenants} actifs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Euro className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Revenus Mensuels</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.monthlyRevenue.toLocaleString()}€</p>
                  <p className="text-xs text-green-600">+5.2% vs mois dernier</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Taux d'Occupation</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(stats.occupancyRate)}&nbsp;%</p>
                  <p className="text-xs text-green-600">Excellent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <AnimatedSection>
            <Card>
              <CardHeader>
                <CardTitle>Évolution des Revenus</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}€`, "Revenus"]} />
                    <Line type="monotone" dataKey="revenue" stroke="#000000" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <Card>
              <CardHeader>
                <CardTitle>Taux d'Occupation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={occupancyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="occupied" fill="#10b981" name="Occupé %" />
                    <Bar dataKey="vacant" fill="#ef4444" name="Vacant %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>

        {/* Quick Access Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Tenants */}
          <AnimatedSection>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Locataires Récents
                  </CardTitle>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/admin/locataires">
                      <Eye className="w-4 h-4 mr-2" />
                      Voir tout
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tenantsData.slice(0, 3).map((tenant) => (
                    <Link
                      key={tenant.id}
                      href={`/admin/locataires/${tenant.id}`}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={tenant.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {tenant.firstName[0]}
                          {tenant.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {tenant.firstName} {tenant.lastName}
                        </p>
                        <p className="text-sm text-gray-500 truncate">{tenant.propertyTitle}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <Badge
                          className={
                            tenant.overduePayments > 0
                              ? "bg-red-100 text-red-800 hover:bg-red-100"
                              : "bg-green-100 text-green-800 hover:bg-green-100"
                          }
                        >
                          {tenant.overduePayments > 0 ? "Retard" : "À jour"}
                        </Badge>
                        <span className="text-xs text-gray-500 mt-1">{tenant.rentAmount}€/mois</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Recent Payments */}
          <AnimatedSection delay={200}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Euro className="w-5 h-5 mr-2" />
                    Paiements Récents
                  </CardTitle>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/admin/paiements">
                      <Eye className="w-4 h-4 mr-2" />
                      Voir tout
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentsData.slice(0, 4).map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{payment.tenantName}</p>
                        <p className="text-sm text-gray-500">{payment.month}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{payment.amount}€</p>
                        <Badge
                          className={
                            payment.status === "paid"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : payment.status === "overdue"
                                ? "bg-red-100 text-red-800 hover:bg-red-100"
                                : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                          }
                        >
                          {payment.status === "paid" ? "Payé" : payment.status === "overdue" ? "Retard" : "En attente"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Recent Maintenance */}
          <AnimatedSection delay={400}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Wrench className="w-5 h-5 mr-2" />
                    Maintenance Récente
                  </CardTitle>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/admin/maintenance">
                      <Eye className="w-4 h-4 mr-2" />
                      Voir tout
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {maintenanceData.slice(0, 4).map((request) => (
                    <div key={request.id} className="space-y-2">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{request.title}</p>
                          <p className="text-sm text-gray-500">{request.tenantName}</p>
                        </div>
                        <Badge
                          className={
                            request.status === "completed"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : request.status === "in-progress"
                                ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                          }
                        >
                          {request.status === "completed"
                            ? "Terminé"
                            : request.status === "in-progress"
                              ? "En cours"
                              : "En attente"}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{new Date(request.reportDate).toLocaleDateString()}</span>
                        <Badge
                          variant={
                            request.priority === "high"
                              ? "destructive"
                              : request.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {request.priority === "high" ? "Haute" : request.priority === "medium" ? "Moyenne" : "Basse"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
