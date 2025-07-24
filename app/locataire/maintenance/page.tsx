"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Wrench, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AnimatedSection from "@/components/animated-section"

export default function MaintenanceRequestPage() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulation d'envoi
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitted(true)
    setIsLoading(false)

    // Redirection après 3 secondes
    setTimeout(() => {
      router.push("/locataire/tableau-de-bord")
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center page-transition">
        <AnimatedSection className="text-center">
          <Card className="shadow-lg border-0 max-w-md mx-auto">
            <CardContent className="p-8">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-light text-gray-900 mb-2">Demande envoyée !</h2>
              <p className="text-gray-600 mb-4">
                Votre demande de maintenance a été transmise. Nous vous contacterons rapidement.
              </p>
              <Button asChild className="bg-black hover:bg-gray-800 btn-hover-lift">
                <Link href="/locataire/tableau-de-bord">Retour au tableau de bord</Link>
              </Button>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 page-transition">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <AnimatedSection className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <Button asChild variant="outline" size="sm" className="micro-interaction bg-transparent">
              <Link href="/locataire/tableau-de-bord">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Link>
            </Button>
          </div>
          <h1 className="text-3xl font-light text-gray-900 mb-2">Nouvelle demande de maintenance</h1>
          <p className="text-gray-600">Décrivez le problème rencontré dans votre logement</p>
        </AnimatedSection>

        {/* Form */}
        <AnimatedSection delay={200}>
          <Card className="shadow-lg border-0 card-hover">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wrench className="w-5 h-5" />
                <span>Détails de la demande</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Titre de la demande *</Label>
                  <Input
                    id="title"
                    placeholder="Ex: Fuite robinet cuisine"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input-focus"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priorité *</Label>
                  <Select value={priority} onValueChange={setPriority} required>
                    <SelectTrigger className="input-focus">
                      <SelectValue placeholder="Sélectionnez la priorité" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Faible - Peut attendre</SelectItem>
                      <SelectItem value="medium">Moyenne - À traiter rapidement</SelectItem>
                      <SelectItem value="high">Élevée - Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description détaillée *</Label>
                  <Textarea
                    id="description"
                    placeholder="Décrivez le problème en détail : localisation, symptômes, depuis quand..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    className="input-focus resize-none"
                    required
                  />
                </div>

                <Alert className="bg-blue-50 border-blue-200">
                  <AlertDescription className="text-blue-800">
                    <strong>Important :</strong> En cas d'urgence (fuite importante, panne électrique, etc.),
                    contactez-nous directement au 01 23 45 67 89.
                  </AlertDescription>
                </Alert>

                <Button
                  type="submit"
                  className="w-full bg-black hover:bg-gray-800 py-3 btn-hover-lift btn-ripple"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Envoi en cours...</span>
                    </div>
                  ) : (
                    "Envoyer la demande"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  )
}
