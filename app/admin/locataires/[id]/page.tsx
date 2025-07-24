"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  User,
  Home,
  Phone,
  Mail,
  Calendar,
  Euro,
  FileText,
  Wrench,
  MapPin,
  Download,
  Send,
  Edit,
  LogOut,
  ArrowLeft,
  AlertTriangle,
  Clock,
} from "lucide-react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import {
  getTenantById,
  getPaymentsByTenantId,
  getDocumentsByTenantId,
  getMaintenanceByTenantId,
} from "@/lib/tenant-data"
import { getAllProperties } from "@/lib/properties-data"
import AnimatedSection from "@/components/animated-section"

export default function TenantDetailPage() {
  const [admin, setAdmin] = useState<any>(null)
  const router = useRouter()
  const params = useParams()
  const tenantId = params.id as string

  const tenant = getTenantById(tenantId)
  const payments = getPaymentsByTenantId(tenantId)
  const documents = getDocumentsByTenantId(tenantId)
  const maintenanceRequests = getMaintenanceByTenantId(tenantId)
  const properties = getAllProperties()
  const property = properties.find((p) => p.id === tenant?.propertyId)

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

  if (!tenant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">Locataire introuvable</h2>
            <p className="text-gray-600 mb-4">Le locataire demandé n'existe pas.</p>
            <Button asChild>
              <Link href="/admin/locataires">Retour à la liste</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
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

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Payé</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">En attente</Badge>
      case "overdue":
        return <Badge variant="destructive">En retard</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getMaintenanceStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Terminé</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">En cours</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">En attente</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">Haute</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Moyenne</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Basse</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  // Calculs pour les statistiques
  const totalPaid = payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0)
  const overduePayments = payments.filter((p) => p.status === "overdue").length
  const pendingPayments = payments.filter((p) => p.status === "pending").length
  const pendingMaintenance = maintenanceRequests.filter((m) => m.status === "pending").length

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
              <h1 className="text-xl font-semibold text-gray-900">
                {tenant.firstName} {tenant.lastName}
              </h1>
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
            <li>
              <Link href="/admin/locataires" className="hover:text-gray-700">
                Locataires
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">
              {tenant.firstName} {tenant.lastName}
            </li>
          </ol>
        </nav>

        {/* Back Button */}
        <AnimatedSection className="mb-6">
          <Button asChild variant="outline">
            <Link href="/admin/locataires">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la liste
            </Link>
          </Button>
        </AnimatedSection>

        {/* Tenant Profile Header */}
        <AnimatedSection className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={tenant.avatar || (tenant.id % 2 === 0 ? "/test-0.png" : "/test-1.png")} />
                  <AvatarFallback className="text-xl">
                    {tenant.firstName[0]}
                    {tenant.lastName[0]}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {tenant.firstName} {tenant.lastName}
                      </h2>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-1" />
                          {tenant.email}
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {tenant.phone}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                      {getStatusBadge(tenant.status)}
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Alerts */}
        {(overduePayments > 0 || pendingMaintenance > 0) && (
          <AnimatedSection className="mb-6 space-y-4">
            {overduePayments > 0 && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>{overduePayments}</strong> paiement(s) en retard nécessitent une attention immédiate.
                </AlertDescription>
              </Alert>
            )}
            {pendingMaintenance > 0 && (
              <Alert className="border-yellow-200 bg-yellow-50">
                <Wrench className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <strong>{pendingMaintenance}</strong> demande(s) de maintenance en attente.
                </AlertDescription>
              </Alert>
            )}
          </AnimatedSection>
        )}

        {/* Tabs */}
        <AnimatedSection>
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="payments">Paiements</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
              <TabsTrigger value="property">Bien</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Euro className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Payé</p>
                        <p className="text-2xl font-bold text-gray-900">{totalPaid}€</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Calendar className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Loyer Mensuel</p>
                        <p className="text-2xl font-bold text-gray-900">{tenant.rentAmount}€</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Clock className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Paiements en attente</p>
                        <p className="text-2xl font-bold text-gray-900">{pendingPayments}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Retards</p>
                        <p className="text-2xl font-bold text-gray-900">{overduePayments}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations Personnelles</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Nom complet</p>
                        <p className="font-medium">
                          {tenant.firstName} {tenant.lastName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium">{tenant.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Téléphone</p>
                        <p className="font-medium">{tenant.phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Informations du Bail</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Home className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Propriété</p>
                        <p className="font-medium">{tenant.propertyTitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Début du bail</p>
                        <p className="font-medium">{new Date(tenant.leaseStart).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Fin du bail</p>
                        <p className="font-medium">{new Date(tenant.leaseEnd).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Euro className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Dépôt de garantie</p>
                        <p className="font-medium">{tenant.deposit}€</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="payments">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Historique des Paiements</CardTitle>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Exporter
                      </Button>
                      <Button variant="outline" size="sm">
                        <Send className="w-4 h-4 mr-2" />
                        Rappel
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Période</TableHead>
                        <TableHead>Montant</TableHead>
                        <TableHead>Échéance</TableHead>
                        <TableHead>Date de paiement</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.map((payment) => (
                        <TableRow key={payment.id}>
                          <TableCell className="font-medium">{payment.month}</TableCell>
                          <TableCell>{payment.amount}€</TableCell>
                          <TableCell>{new Date(payment.dueDate).toLocaleDateString()}</TableCell>
                          <TableCell>
                            {payment.paidDate ? new Date(payment.paidDate).toLocaleDateString() : "-"}
                          </TableCell>
                          <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {payment.receiptUrl && (
                                <Button variant="outline" size="sm">
                                  <Download className="w-4 h-4" />
                                </Button>
                              )}
                              {payment.status === "overdue" && (
                                <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                                  <Send className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Documents</CardTitle>
                    <Button size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Ajouter un document
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-8 h-8 text-gray-400" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-gray-600">
                              {doc.type} • {doc.size} • {new Date(doc.uploadDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Télécharger
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Maintenance Tab */}
            <TabsContent value="maintenance">
              <Card>
                <CardHeader>
                  <CardTitle>Demandes de Maintenance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {maintenanceRequests.map((request) => (
                      <div key={request.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-medium">{request.title}</h3>
                              {getMaintenanceStatusBadge(request.status)}
                              {getPriorityBadge(request.priority)}
                            </div>
                            <p className="text-gray-600 mb-3">{request.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Signalé le {new Date(request.reportDate).toLocaleDateString()}</span>
                              {request.completedDate && (
                                <span>Terminé le {new Date(request.completedDate).toLocaleDateString()}</span>
                              )}
                              {request.cost && <span>Coût: {request.cost}€</span>}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Property Tab */}
            <TabsContent value="property">
              {property && (
                <Card>
                  <CardHeader>
                    <CardTitle>Détails de la Propriété</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Home className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-600">Titre</p>
                            <p className="font-medium">{property.title}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-600">Adresse</p>
                            <p className="font-medium">{property.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Euro className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-600">Prix</p>
                            <p className="font-medium">{property.price}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Description</p>
                          <p className="text-gray-900">{property.description}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Caractéristiques</p>
                          <div className="flex flex-wrap gap-2">
                            {property.features?.map((feature, index) => (
                              <Badge key={index} variant="secondary">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </AnimatedSection>
      </div>
    </div>
  )
}
