"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Home, Users, Award, Eye, Heart, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import AnimatedSection from "@/components/animated-section"
import { getAllProperties } from "@/lib/properties-data"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { useRouter } from "next/navigation"
import dynamic from "next/dynamic"

const MapBiens = dynamic(() => import("@/components/MapBiens"), { ssr: false })

export default function HomePage() {
  const allProperties = getAllProperties()
  const featuredProperties = allProperties.slice(0, 3) // Prendre les 3 premiers

  // Recherche
  const [search, setSearch] = useState("")
  const [type, setType] = useState("")
  const [localisation, setLocalisation] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.append("q", search)
    if (type) params.append("type", type)
    if (localisation) params.append("localisation", localisation)
    router.push(`/biens${params.toString() ? `?${params.toString()}` : ""}`)
  }

  // Images pour la galerie - mélange de différents biens
  const galleryImages = [
    {
      src: "/salon_moderne.jpg",
      alt: "Salon moderne avec vue panoramique",
      title: "Salon moderne",
      propertyId: 1,
    },
    {
      src: "/cuisine_equipee.jpg",
      alt: "Cuisine design contemporaine",
      title: "Cuisine équipée",
      propertyId: 2,
    },
    {
      src: "/Chambre_parentale.jpg",
      alt: "Chambre élégante et lumineuse",
      title: "Chambre parentale",
      propertyId: 6,
    },
    {
      src: "/terrasse.jpeg",
      alt: "Terrasse avec vue sur Paris",
      title: "Terrasse panoramique",
      propertyId: 6,
    },
    {
      src: "/jardin.jpg",
      alt: "Jardin privatif verdoyant",
      title: "Jardin privé",
      propertyId: 2,
    },
    {
      src: "/loft.png",
      alt: "Loft industriel moderne",
      title: "Espace loft",
      propertyId: 4,
    },
    {
      src: "/sdb.png",
      alt: "Salle de bain en marbre",
      title: "Salle de bain",
      propertyId: 6,
    },
    {
      src: "/balcon.jpeg",
      alt: "Balcon parisien charmant",
      title: "Balcon parisien",
      propertyId: 1,
    },
  ]

  return (
    <div className="min-h-screen page-transition">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            src="/v-test.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="object-cover w-full h-full absolute inset-0 z-0"
            style={{ objectFit: "cover" }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <AnimatedSection animation="fadeInDown" delay={300}>
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide text-reveal">
              <span>Votre nouveau</span>
              <span className="block font-normal">chez-vous vous attend</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={600}>
            <p className="text-xl md:text-2xl mb-8 font-light opacity-90">
              Découvrez notre sélection exclusive de biens d'exception
            </p>
          </AnimatedSection>

          <AnimatedSection animation="scaleIn" delay={900}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg btn-hover-lift btn-ripple micro-interaction"
              >
                <Link href="/biens">Découvrir nos biens</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg bg-transparent btn-hover-lift btn-ripple micro-interaction"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4 text-gray-900">Nos services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Présentation des biens disponibles et gestion des locataires.
            </p>
          </AnimatedSection>

          <AnimatedSection stagger className="grid md:grid-cols-3 gap-8">
            <div className="text-center group interactive-element">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 float glow micro-interaction">
                <Home className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <h3 className="text-2xl font-light mb-4 transition-colors duration-300 group-hover:text-black">
                Location résidentielle
              </h3>
              <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                Appartements et chambres confortables et bien situés autour de Toulouse.
              </p>
            </div>

            <div className="text-center group interactive-element">
              <div
                className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 float glow micro-interaction"
                style={{ animationDelay: "1s" }}
              >
                <Users className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <h3 className="text-2xl font-light mb-4 transition-colors duration-300 group-hover:text-black">
                Gestion directe
              </h3>
              <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                Un contact unique et réactif pour simplifier vos échanges et démarches.
              </p>
            </div>

            <div className="text-center group interactive-element">
              <div
                className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 float glow micro-interaction"
                style={{ animationDelay: "2s" }}
              >
                <Award className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <h3 className="text-2xl font-light mb-4 transition-colors duration-300 group-hover:text-black">
                Garantie qualité
              </h3>
              <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                Des biens soignés, fonctionnels et prêts à accueillir vos projets sur le long terme.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="flex flex-col items-center text-center mb-12">
            <h1 className="text-5xl font-light mb-4 text-gray-900 leading-tight max-w-3xl">
              Trouvez votre logement autour de Toulouse
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-2">
              Studios, appartements et colocs à louer à Colomiers, Bellefontaine et dans les quartiers proches de Toulouse.<br />
              Des logements modernes, pratiques et bien situés, pensés pour votre confort et votre mobilité.
            </p>
            <div className="h-1 w-24 bg-black rounded-full mt-4 mb-2 opacity-20" />
          </AnimatedSection>

          <AnimatedSection stagger className="grid md:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <Card
                key={property.id}
                className="group overflow-hidden border-0 shadow-lg card-hover"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-64 overflow-hidden image-container">
                  <Image
                    src={property.images[0] || "/test-0.png"}
                    alt={property.title}
                    fill
                    className="object-cover card-image image-zoom-effect"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-medium mb-2 text-gray-900 transition-colors duration-300 group-hover:text-black">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-3 transition-colors duration-300 group-hover:text-gray-800">
                    <MapPin className="w-4 h-4 mr-1 transition-transform duration-300 group-hover:scale-110 micro-interaction" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-light text-black transition-all duration-300 group-hover:scale-105">
                      {property.price}
                    </span>
                    <Button
                      asChild
                      variant="outline"
                      className="hover:bg-black hover:text-white transition-all duration-300 bg-transparent btn-hover-lift btn-ripple micro-interaction"
                    >
                      <Link href={`/biens/${property.id}`}>Voir plus</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </AnimatedSection>

          <AnimatedSection className="text-center mt-12" delay={800}>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:bg-black hover:text-white transition-all duration-300 px-8 bg-transparent btn-hover-lift btn-ripple micro-interaction"
            >
              <Link href="/biens">Voir tous nos biens</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Carte interactive */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <AnimatedSection className="flex flex-col items-center text-center mb-10">
            <h2 className="text-3xl font-light mb-6 text-gray-900 leading-tight max-w-4xl">
              Explorez nos logements sur la carte
            </h2>
            <p className="text-gray-600 mb-6 max-w-4xl mx-auto text-lg">
              Visualisez la localisation de tous nos studios, appartements et colocs autour de Toulouse, Colomiers, Bellefontaine et quartiers proches.<br />
              Cliquez sur un marqueur pour voir le détail du logement.
            </p>
            <div className="h-1 w-20 bg-black rounded-full mt-2 mb-4 opacity-20" />
          </AnimatedSection>
          <MapBiens />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4 text-gray-900">Galerie de nos biens</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez l'élégance et le raffinement de nos propriétés d'exception
            </p>
          </AnimatedSection>

          <AnimatedSection stagger className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg gallery-item bg-white"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden image-container">
                  <Image
                    src={image.src || "/test-0.png"}
                    alt={image.alt}
                    fill
                    className="object-cover gallery-image image-zoom-effect transition-all duration-500 group-hover:brightness-110"
                  />

                  {/* Overlay avec titre et actions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-medium mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        {image.title}
                      </h3>
                      <div className="flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                        <Button
                          asChild
                          size="sm"
                          className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-black transition-all duration-300 micro-interaction"
                        >
                          <Link href={`/biens/${image.propertyId}`} className="group/btn">
                            <Eye className="w-4 h-4 mr-1 transition-transform duration-300 group-hover/btn:scale-110" />
                            Voir
                          </Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-white hover:text-red-400 hover:bg-white/20 transition-all duration-300 group/heart micro-interaction"
                        >
                          <Heart className="w-4 h-4 transition-all duration-300 group-hover/heart:scale-110 group-hover/heart:fill-current" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Badge de type de bien */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs micro-interaction">
                      {allProperties.find((p) => p.id === image.propertyId)?.type || "Premium"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </AnimatedSection>

          {/* Bouton pour voir plus de photos */}
          <AnimatedSection className="text-center mt-12" delay={1000}>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:bg-black hover:text-white transition-all duration-300 px-8 bg-transparent btn-hover-lift btn-ripple group micro-interaction"
            >
              <Link href="/biens">
                <Eye className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
                Voir toutes nos propriétés
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white gradient-animate">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-4xl font-light mb-6">Prêt à trouver votre nouveau logement ?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour une consultation personnalisée
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg btn-hover-lift btn-ripple animate-pulse-slow micro-interaction"
            >
              <Link href="/contact">Prendre rendez-vous</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
