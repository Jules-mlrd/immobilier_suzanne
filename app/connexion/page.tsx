"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Lock, Mail, Home, User, Shield } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authenticateTenant } from "@/lib/tenant-data"
import { authenticateAdmin } from "@/lib/admin-data"
import AnimatedSection from "@/components/animated-section"

export default function LoginPage() {
  const [tenantEmail, setTenantEmail] = useState("")
  const [tenantPassword, setTenantPassword] = useState("")
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [showTenantPassword, setShowTenantPassword] = useState(false)
  const [showAdminPassword, setShowAdminPassword] = useState(false)
  const [tenantError, setTenantError] = useState("")
  const [adminError, setAdminError] = useState("")
  const [tenantLoading, setTenantLoading] = useState(false)
  const [adminLoading, setAdminLoading] = useState(false)
  const router = useRouter()

  const handleTenantSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTenantLoading(true)
    setTenantError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const tenant = authenticateTenant(tenantEmail, tenantPassword)

      if (tenant) {
        localStorage.setItem("tenant", JSON.stringify(tenant))
        router.push("/locataire/tableau-de-bord")
      } else {
        setTenantError("Email ou mot de passe incorrect")
      }
    } catch (err) {
      setTenantError("Une erreur est survenue lors de la connexion")
    } finally {
      setTenantLoading(false)
    }
  }

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAdminLoading(true)
    setAdminError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const admin = authenticateAdmin(adminEmail, adminPassword)

      if (admin) {
        localStorage.setItem("admin", JSON.stringify(admin))
        router.push("/admin/dashboard")
      } else {
        setAdminError("Email ou mot de passe incorrect")
      }
    } catch (err) {
      setAdminError("Une erreur est survenue lors de la connexion")
    } finally {
      setAdminLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 page-transition">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <Link href="/" className="inline-flex items-center space-x-2 mb-8 group">
            <Home className="w-8 h-8 text-black transition-all duration-300 group-hover:scale-110" />
            <span className="text-xl font-medium text-black">Immobilier Premium</span>
          </Link>
          <h1 className="text-3xl font-light text-gray-900 mb-2">Connexion</h1>
          <p className="text-gray-600">Accédez à votre espace personnel</p>
        </AnimatedSection>

        {/* Login Tabs */}
        <AnimatedSection delay={200}>
          <Card className="shadow-lg border-0 card-hover">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-light text-center">Se connecter</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tenant" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="tenant" className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Locataire</span>
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Administration</span>
                  </TabsTrigger>
                </TabsList>

                {/* Tenant Login */}
                <TabsContent value="tenant">
                  <form onSubmit={handleTenantSubmit} className="space-y-6">
                    {tenantError && (
                      <Alert variant="destructive" className="animate-scale-in">
                        <AlertDescription>{tenantError}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="tenant-email" className="text-sm font-medium text-gray-700">
                        Adresse email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="tenant-email"
                          type="email"
                          placeholder="votre@email.com"
                          value={tenantEmail}
                          onChange={(e) => setTenantEmail(e.target.value)}
                          className="pl-10 input-focus"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tenant-password" className="text-sm font-medium text-gray-700">
                        Mot de passe
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="tenant-password"
                          type={showTenantPassword ? "text" : "password"}
                          placeholder="Votre mot de passe"
                          value={tenantPassword}
                          onChange={(e) => setTenantPassword(e.target.value)}
                          className="pl-10 pr-10 input-focus"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowTenantPassword(!showTenantPassword)}
                          className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors micro-interaction"
                        >
                          {showTenantPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-black hover:bg-gray-800 py-3 btn-hover-lift btn-ripple"
                      disabled={tenantLoading}
                    >
                      {tenantLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Connexion...</span>
                        </div>
                      ) : (
                        "Se connecter"
                      )}
                    </Button>

                    <div className="text-center">
                      <Link
                        href="/contact"
                        className="text-sm text-gray-600 hover:text-black transition-colors micro-interaction"
                      >
                        Mot de passe oublié ? Contactez-nous
                      </Link>
                    </div>
                  </form>

                  {/* Demo Info for Tenant */}
                  <div className="mt-6">
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <h3 className="font-medium text-blue-900 mb-2">Compte de démonstration</h3>
                        <div className="text-sm text-blue-800 space-y-1">
                          <p>
                            <strong>Email :</strong> marie.dubois@email.com
                          </p>
                          <p>
                            <strong>Mot de passe :</strong> demo123
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Admin Login */}
                <TabsContent value="admin">
                  <form onSubmit={handleAdminSubmit} className="space-y-6">
                    {adminError && (
                      <Alert variant="destructive" className="animate-scale-in">
                        <AlertDescription>{adminError}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="admin-email" className="text-sm font-medium text-gray-700">
                        Adresse email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="admin@immobilier-premium.fr"
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                          className="pl-10 input-focus"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-password" className="text-sm font-medium text-gray-700">
                        Mot de passe
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="admin-password"
                          type={showAdminPassword ? "text" : "password"}
                          placeholder="Votre mot de passe"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="pl-10 pr-10 input-focus"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowAdminPassword(!showAdminPassword)}
                          className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors micro-interaction"
                        >
                          {showAdminPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gray-900 hover:bg-black py-3 btn-hover-lift btn-ripple"
                      disabled={adminLoading}
                    >
                      {adminLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Connexion...</span>
                        </div>
                      ) : (
                        "Accéder à l'administration"
                      )}
                    </Button>
                  </form>

                  {/* Demo Info for Admin */}
                  <div className="mt-6">
                    <Card className="bg-gray-900 text-white">
                      <CardContent className="p-4">
                        <h3 className="font-medium mb-2">Compte administrateur</h3>
                        <div className="text-sm text-gray-300 space-y-1">
                          <p>
                            <strong>Email :</strong> admin@immobilier-premium.fr
                          </p>
                          <p>
                            <strong>Mot de passe :</strong> admin123
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </AnimatedSection>

        <div className="text-center">
          <Link href="/" className="text-sm text-gray-600 hover:text-black transition-colors micro-interaction">
            ← Retour au site principal
          </Link>
        </div>
      </div>
    </div>
  )
}
