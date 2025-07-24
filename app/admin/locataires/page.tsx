"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Search,
  Users,
  UserCheck,
  AlertTriangle,
  Euro,
  Eye,
  Edit,
  Trash2,
  Download,
  Plus,
  LogOut,
  Home,
  Filter,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getTenantsWithPaymentStatus } from "@/lib/admin-data"
import AnimatedSection from "@/components/animated-section"

export default function TenantsManagementPage() {
  const [admin, setAdmin] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentFilter, setPaymentFilter] = useState("all")
  const router = useRouter()

  const tenantsData = getTenantsWithPaymentStatus()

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

  // Filtrage des locataires
  const filteredTenants = tenantsData.filter((tenant) => {
    const matchesSearch =
      tenant.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || tenant.status === statusFilter

    const matchesPayment =
      paymentFilter === "all" ||
      (paymentFilter === "overdue" && tenant.overduePayments > 0) ||
      (paymentFilter === "pending" && tenant.pendingPayments > 0) ||
      (paymentFilter === "uptodate" && tenant.overduePayments === 0 && tenant.pendingPayments === 0)

    return matchesSearch && matchesStatus && matchesPayment
  })

  // Statistiques
  const stats = {
    total: tenantsData.length,
    active: tenantsData.filter((t) => t.status === "active").length,
    overdue: tenantsData.filter((t) => t.overduePayments > 0).length,
    averageRent: Math.round(tenantsData.reduce((sum, t) => sum + t.rentAmount, 0) / tenantsData.length),
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Actif</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">En attente</Badge>
      case "terminated":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Résilié</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentStatus = (tenant: any) => {
    if (tenant.overduePayments > 0) {
      return <Badge variant="destructive">Retard ({tenant.overduePayments})</Badge>
    }
    if (tenant.pendingPayments > 0) {
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          En attente ({tenant.pendingPayments})
        </Badge>
      )
    }
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">À jour</Badge>
  }

  if (!admin) {
    return <div>Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 group">
                <Home className="w-6 h-6 text-black transition-all duration-300 group-hover:scale-110" />
                <span className="text-lg font-medium text-black">Suzanne Immobilier</span>
              </Link>
              <div className="text-gray-300">|</div>
              <h1 className="text-xl font-semibold text-gray-900">Gestion des Locataires</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Bonjour, {admin.name}</span>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="hover:bg-red-50 hover:text-red-600 hover:border-red-200 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/admin/dashboard" className="hover:text-gray-700">
                Dashboard
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Locataires</li>
          </ol>
        </nav>

        {/* Statistics Cards */}
        <AnimatedSection className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" stagger>
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Locataires</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Locataires Actifs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Retards de Paiement</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.overdue}</p>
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
                  <p className="text-sm font-medium text-gray-600">Loyer Moyen</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.averageRent}€</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Alerts */}
        {stats.overdue > 0 && (
          <AnimatedSection className="mb-6">
            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                <strong>{stats.overdue}</strong> locataire(s) ont des paiements en retard qui nécessitent votre
                attention.
              </AlertDescription>
            </Alert>
          </AnimatedSection>
        )}

        {/* Filters and Actions */}
        <AnimatedSection className="mb-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filtres et Actions
                </CardTitle>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Exporter
                  </Button>
                  <Button size="sm" className="bg-black hover:bg-gray-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Nouveau Locataire
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher un locataire..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="terminated">Résilié</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Paiements" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les paiements</SelectItem>
                    <SelectItem value="uptodate">À jour</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="overdue">En retard</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setStatusFilter("all")
                    setPaymentFilter("all")
                  }}
                >
                  Réinitialiser
                </Button>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Tenants Table */}
        <AnimatedSection>
          <Card>
            <CardHeader>
              <CardTitle>Liste des Locataires ({filteredTenants.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Locataire</TableHead>
                      <TableHead>Propriété</TableHead>
                      <TableHead>Loyer</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Paiements</TableHead>
                      <TableHead>Dernier Paiement</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTenants.map((tenant) => (
                      <TableRow key={tenant.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={tenant.avatar || (tenant.id % 2 === 0 ? "/test-0.png" : "/test-1.png")} />
                              <AvatarFallback>
                                {tenant.firstName[0]}
                                {tenant.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-gray-900">
                                {tenant.firstName} {tenant.lastName}
                              </div>
                              <div className="text-sm text-gray-500">{tenant.email}</div>
                              <div className="text-sm text-gray-500">{tenant.phone}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="font-medium text-gray-900">{tenant.propertyTitle}</div>
                            <div className="text-gray-500">
                              Bail: {new Date(tenant.leaseStart).toLocaleDateString()} -{" "}
                              {new Date(tenant.leaseEnd).toLocaleDateString()}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="font-medium text-gray-900">{tenant.rentAmount}€/mois</div>
                            <div className="text-gray-500">Dépôt: {tenant.deposit}€</div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(tenant.status)}</TableCell>
                        <TableCell>{getPaymentStatus(tenant)}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {tenant.lastPaymentDate ? (
                              <>
                                <div className="text-gray-900">
                                  {new Date(tenant.lastPaymentDate).toLocaleDateString()}
                                </div>
                                <div className="text-gray-500">Total: {tenant.totalPaid}€</div>
                              </>
                            ) : (
                              <span className="text-gray-500">Aucun paiement</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button
                              asChild
                              variant="outline"
                              size="sm"
                              className="hover:bg-blue-50 hover:text-blue-600 bg-transparent"
                            >
                              <Link href={`/admin/locataires/${tenant.id}`}>
                                <Eye className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="hover:bg-yellow-50 hover:text-yellow-600 bg-transparent"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="hover:bg-red-50 hover:text-red-600 bg-transparent"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {filteredTenants.length === 0 && (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Aucun locataire trouvé avec ces critères</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  )
}
