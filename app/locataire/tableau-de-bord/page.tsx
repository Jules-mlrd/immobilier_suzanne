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

export default function TenantDashboardPage() {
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
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header épuré et simplifié */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Titre de la section */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-gray-900">Espace Locataire</h1>
                <p className="text-sm text-gray-500">Tableau de bord personnel</p>
              </div>
            </div>

            {/* Actions utilisateur */}
            <div className="flex items-center space-x-3">
              <Button asChild variant="ghost" size="sm" className="hover:bg-gray-100 micro-interaction">
                <Link href="/contact">
                  <Phone className="w-4 h-4 mr-2" />
                  Support
                </Link>
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="hover:bg-red-50 hover:text-red-600 micro-interaction"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Section de bienvenue améliorée */}
        <AnimatedSection className="mb-8">
          <div className="bg-gradient-to-r from-black to-gray-800 rounded-xl p-8 text-white shadow-lg">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                {/* Avatar du locataire */}
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <User className="w-8 h-8 text-white" />
                </div>

                <div>
                  <h2 className="text-2xl font-light mb-2">
                    Bonjour {tenant.firstName} {tenant.lastName}
                  </h2>
                  <div className="flex items-center space-x-2 mb-3">
                    <MapPin className="w-4 h-4 text-white/80" />
                    <span className="text-white/90">{tenant.propertyTitle}</span>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-white/70">
                    <div className="flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      <span>{tenant.email}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Phone className="w-4 h-4" />
                      <span>{tenant.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informations financières */}
              <div className="text-right">
                <div className="text-3xl font-light mb-1">{tenant.rentAmount}€</div>
                <div className="text-sm text-white/70">Loyer mensuel</div>
                <div className="mt-2 text-sm">
                  <span className="text-white/70">Bail jusqu'au </span>
                  <span className="text-white">{new Date(tenant.leaseEnd).toLocaleDateString("fr-FR")}</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Alertes avec design amélioré */}
        {(overduePayments > 0 || pendingPayments > 0) && (
          <AnimatedSection delay={200} className="mb-8">
            <div className="grid gap-4 md:grid-cols-2">
              {overduePayments > 0 && (
                <Alert variant="destructive" className="animate-scale-in border-red-200 bg-red-50">
                  <AlertCircle className="h-5 w-5" />
                  <AlertDescription className="font-medium">
                    {overduePayments} paiement(s) en retard
                    <div className="text-sm font-normal mt-1 text-red-700">
                      Veuillez régulariser votre situation rapidement
                    </div>
                  </AlertDescription>
                </Alert>
              )}
              {pendingPayments > 0 && (
                <Alert className="border-yellow-200 bg-yellow-50 animate-scale-in">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <AlertDescription className="text-yellow-800 font-medium">
                    {pendingPayments} paiement(s) en attente
                    <div className="text-sm font-normal mt-1">Échéance à venir ce mois</div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </AnimatedSection>
        )}

        {/* Statistiques rapides */}
        <AnimatedSection delay={300} className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="shadow-sm border-0 card-hover bg-white">
              <CardContent className="p-4 text-center">
                <CreditCard className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-light text-gray-900">
                  {payments.filter((p) => p.status === "paid").length}
                </div>
                <div className="text-sm text-gray-500">Paiements effectués</div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-0 card-hover bg-white">
              <CardContent className="p-4 text-center">
                <FileText className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-light text-gray-900">{documents.length}</div>
                <div className="text-sm text-gray-500">Documents</div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-0 card-hover bg-white">
              <CardContent className="p-4 text-center">
                <Wrench className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-light text-gray-900">{maintenance.length}</div>
                <div className="text-sm text-gray-500">Demandes maintenance</div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-0 card-hover bg-white">
              <CardContent className="p-4 text-center">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-light text-gray-900">{payments.filter((p) => p.receiptSent).length}</div>
                <div className="text-sm text-gray-500">Quittances envoyées</div>
              </CardContent>
            </Card>
          </div>
        </AnimatedSection>

        {/* Contenu principal avec onglets améliorés */}
        <AnimatedSection delay={400}>
          <Tabs defaultValue="payments" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm h-12">
              <TabsTrigger
                value="payments"
                className="flex items-center space-x-2 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                <CreditCard className="w-4 h-4" />
                <span className="hidden sm:inline">Paiements</span>
              </TabsTrigger>
              <TabsTrigger
                value="documents"
                className="flex items-center space-x-2 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Documents</span>
              </TabsTrigger>
              <TabsTrigger
                value="maintenance"
                className="flex items-center space-x-2 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                <Wrench className="w-4 h-4" />
                <span className="hidden sm:inline">Maintenance</span>
              </TabsTrigger>
              <TabsTrigger
                value="profile"
                className="flex items-center space-x-2 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Profil</span>
              </TabsTrigger>
            </TabsList>

            {/* Payments Tab */}
            <TabsContent value="payments">
              <Card className="shadow-sm border-0 card-hover">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="w-5 h-5" />
                      <span>Historique des paiements</span>
                    </div>
                    <Badge variant="outline" className="text-gray-600">
                      {payments.length} paiements
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-medium">Période</TableHead>
                        <TableHead className="font-medium">Montant</TableHead>
                        <TableHead className="font-medium">Échéance</TableHead>
                        <TableHead className="font-medium">Statut</TableHead>
                        <TableHead className="font-medium">Quittance</TableHead>
                        <TableHead className="font-medium">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.map((payment) => (
                        <TableRow key={payment.id} className="interactive-element hover:bg-gray-50">
                          <TableCell className="font-medium">{payment.month}</TableCell>
                          <TableCell className="font-medium">{payment.amount}€</TableCell>
                          <TableCell>{new Date(payment.dueDate).toLocaleDateString("fr-FR")}</TableCell>
                          <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                          <TableCell>
                            {payment.receiptSent ? (
                              <div className="flex items-center text-green-600">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                <span className="text-sm">Envoyée</span>
                              </div>
                            ) : (
                              <div className="flex items-center text-gray-400">
                                <Clock className="w-4 h-4 mr-1" />
                                <span className="text-sm">En attente</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            {payment.receiptUrl && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="micro-interaction bg-transparent hover:bg-black hover:text-white"
                                onClick={() => window.open(payment.receiptUrl, "_blank")}
                              >
                                <Download className="w-4 h-4 mr-1" />
                                <span className="hidden sm:inline">Télécharger</span>
                              </Button>
                            )}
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
              <Card className="shadow-sm border-0 card-hover">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-5 h-5" />
                      <span>Mes documents</span>
                    </div>
                    <Badge variant="outline" className="text-gray-600">
                      {documents.length} documents
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid gap-4">
                    {documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-4 border rounded-lg interactive-element hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-gray-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{doc.name}</h3>
                            <p className="text-sm text-gray-500">
                              {new Date(doc.uploadDate).toLocaleDateString("fr-FR")} • {doc.size}
                            </p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="micro-interaction bg-transparent hover:bg-black hover:text-white"
                          onClick={() => window.open(doc.url, "_blank")}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          <span className="hidden sm:inline">Télécharger</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Maintenance Tab */}
            <TabsContent value="maintenance">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Demandes de maintenance</h3>
                  <Button asChild className="bg-black hover:bg-gray-800 btn-hover-lift btn-ripple">
                    <Link href="/locataire/maintenance">
                      <Wrench className="w-4 h-4 mr-2" />
                      Nouvelle demande
                    </Link>
                  </Button>
                </div>

                <Card className="shadow-sm border-0 card-hover">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {maintenance.map((request) => (
                        <div key={request.id} className="border rounded-lg p-4 interactive-element hover:bg-gray-50">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900 mb-1">{request.title}</h3>
                              <p className="text-sm text-gray-600 mb-2">{request.description}</p>
                            </div>
                            <div className="flex space-x-2 ml-4">
                              {getMaintenanceStatusBadge(request.status)}
                              {getPriorityBadge(request.priority)}
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Signalé le {new Date(request.reportDate).toLocaleDateString("fr-FR")}
                            </div>
                            {request.cost && (
                              <div className="flex items-center">
                                <Euro className="w-4 h-4 mr-1" />
                                {request.cost}€
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card className="shadow-sm border-0 card-hover">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5" />
                    <span>Informations du bail</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Bien loué</label>
                        <p className="text-gray-900 font-medium">{tenant.propertyTitle}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Loyer mensuel</label>
                        <p className="text-gray-900 font-medium">{tenant.rentAmount}€</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Dépôt de garantie</label>
                        <p className="text-gray-900 font-medium">{tenant.deposit}€</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Début du bail</label>
                        <p className="text-gray-900 font-medium">
                          {new Date(tenant.leaseStart).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Fin du bail</label>
                        <p className="text-gray-900 font-medium">
                          {new Date(tenant.leaseEnd).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Statut</label>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                          {tenant.status === "active" ? "Actif" : tenant.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </AnimatedSection>
      </div>
    </div>
  )
}
