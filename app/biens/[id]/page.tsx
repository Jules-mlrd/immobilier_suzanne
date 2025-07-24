import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Home,
  Maximize,
  Phone,
  Mail,
  Calendar,
  Bed,
  Bath,
  Car,
  CableCarIcon as Elevator,
  Wifi,
  Shield,
  TreePine,
  Building,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { getPropertyById } from "@/lib/properties-data"
import { notFound } from "next/navigation"
import AnimatedSection from "@/components/animated-section"

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const propertyId = Number.parseInt(params.id)
  const property = getPropertyById(propertyId)

  if (!property) {
    notFound()
  }

  const getFeatureIcon = (feature: string) => {
    const lowerFeature = feature.toLowerCase()
    if (lowerFeature.includes("parking") || lowerFeature.includes("garage")) return <Car className="w-4 h-4" />
    if (lowerFeature.includes("ascenseur") || lowerFeature.includes("elevator")) return <Elevator className="w-4 h-4" />
    if (lowerFeature.includes("balcon") || lowerFeature.includes("terrasse")) return <TreePine className="w-4 h-4" />
    if (lowerFeature.includes("wifi") || lowerFeature.includes("fibre")) return <Wifi className="w-4 h-4" />
    if (lowerFeature.includes("gardien") || lowerFeature.includes("sécurité")) return <Shield className="w-4 h-4" />
    return <Building className="w-4 h-4" />
  }

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Image Carousel */}
      <section className="bg-white">
        <div className="container mx-auto px-4 py-8">
          <AnimatedSection>
            <Carousel className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {property.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden card-hover image-container">
                      <Image
                        src={image || (index % 2 === 0 ? "/test-0.png" : "/test-1.png")}
                        alt={`${property.title} - Image ${index + 1}`}
                        fill
                        className="object-cover carousel-image image-zoom-effect"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="btn-hover-lift micro-interaction" />
              <CarouselNext className="btn-hover-lift micro-interaction" />
            </Carousel>
          </AnimatedSection>
        </div>
      </section>

      {/* Property Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="fadeInLeft">
                <div className="bg-white rounded-lg p-8 shadow-lg card-hover">
                  <div className="mb-6">
                    <Badge variant="secondary" className="mb-4 animate-scale-in micro-interaction">
                      {property.type}
                    </Badge>
                    <h1 className="text-4xl font-light mb-4 text-gray-900">{property.title}</h1>
                    <div className="flex items-center text-gray-600 mb-4 group">
                      <MapPin className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110 micro-interaction" />
                      <span className="text-lg">{property.location}</span>
                    </div>
                    <div className="text-3xl font-light text-black mb-6 animate-pulse-slow">{property.price}</div>
                  </div>

                  {/* Property Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 p-6 bg-gray-50 rounded-lg animate-stagger">
                    <div className="text-center group interactive-element">
                      <Maximize className="w-8 h-8 mx-auto mb-2 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-black micro-interaction" />
                      <div className="text-2xl font-light">{property.surface}</div>
                      <div className="text-sm text-gray-600">Surface</div>
                    </div>
                    <div className="text-center group interactive-element">
                      <Home className="w-8 h-8 mx-auto mb-2 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-black micro-interaction" />
                      <div className="text-2xl font-light">{property.rooms}</div>
                      <div className="text-sm text-gray-600">Pièces</div>
                    </div>
                    <div className="text-center group interactive-element">
                      <Bed className="w-8 h-8 mx-auto mb-2 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-black micro-interaction" />
                      <div className="text-2xl font-light">{property.details.bedrooms}</div>
                      <div className="text-sm text-gray-600">Chambres</div>
                    </div>
                    <div className="text-center group interactive-element">
                      <Bath className="w-8 h-8 mx-auto mb-2 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-black micro-interaction" />
                      <div className="text-2xl font-light">{property.details.bathrooms}</div>
                      <div className="text-sm text-gray-600">Salles de bain</div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-light mb-4 text-gray-900">Description</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-light mb-4 text-gray-900">Équipements</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-stagger">
                      {property.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-all duration-300 interactive-element"
                        >
                          <div className="mr-3 text-gray-600 group-hover:text-black transition-colors duration-300 micro-interaction">
                            {getFeatureIcon(feature)}
                          </div>
                          <span className="text-gray-700 group-hover:text-black transition-colors duration-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Property Details */}
                  <div>
                    <h2 className="text-2xl font-light mb-4 text-gray-900">Détails du bien</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Étage</span>
                          <span className="font-medium">{property.details.floor}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Ascenseur</span>
                          <span className="font-medium">{property.details.elevator ? "Oui" : "Non"}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Parking</span>
                          <span className="font-medium">{property.details.parking ? "Inclus" : "Non"}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Meublé</span>
                          <span className="font-medium">{property.details.furnished ? "Oui" : "Non"}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Disponible à partir du</span>
                          <span className="font-medium">{property.details.availableFrom}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Dépôt de garantie</span>
                          <span className="font-medium">{property.details.deposit}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Charges</span>
                          <span className="font-medium">{property.details.charges}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 interactive-element">
                          <span className="text-gray-600">Animaux</span>
                          <span className="font-medium">{property.details.pets ? "Acceptés" : "Non acceptés"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Nearby Section */}
              <AnimatedSection animation="fadeInLeft" delay={300}>
                <div className="bg-white rounded-lg p-8 shadow-lg mt-8 card-hover">
                  <h2 className="text-2xl font-light mb-6 text-gray-900">À proximité</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="font-medium mb-3 text-gray-900">Transports</h3>
                      <ul className="space-y-2">
                        {property.nearby.transport.map((item, index) => (
                          <li key={index} className="text-gray-600 text-sm flex items-center interactive-element">
                            <div className="w-2 h-2 bg-black rounded-full mr-2 micro-interaction"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-medium mb-3 text-gray-900">Commerces</h3>
                      <ul className="space-y-2">
                        {property.nearby.shops.map((item, index) => (
                          <li key={index} className="text-gray-600 text-sm flex items-center interactive-element">
                            <div className="w-2 h-2 bg-black rounded-full mr-2 micro-interaction"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-medium mb-3 text-gray-900">Écoles</h3>
                      <ul className="space-y-2">
                        {property.nearby.schools.map((item, index) => (
                          <li key={index} className="text-gray-600 text-sm flex items-center interactive-element">
                            <div className="w-2 h-2 bg-black rounded-full mr-2 micro-interaction"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Contact Card */}
              <AnimatedSection animation="fadeInRight">
                <Card className="mb-8 shadow-lg border-0 card-hover">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-light mb-6 text-gray-900">Intéressé par ce bien ?</h3>
                    <div className="space-y-4 animate-stagger">
                      <Button
                        asChild
                        className="w-full bg-black hover:bg-gray-800 py-3 text-lg btn-hover-lift btn-ripple group micro-interaction"
                      >
                        <Link href="/contact">
                          <Mail className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                          Nous contacter
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full hover:bg-black hover:text-white py-3 text-lg bg-transparent btn-hover-lift btn-ripple group micro-interaction"
                      >
                        <Phone className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                        01 23 45 67 89
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full hover:bg-black hover:text-white py-3 text-lg bg-transparent btn-hover-lift btn-ripple group micro-interaction"
                      >
                        <Calendar className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                        Planifier une visite
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              {/* Price Summary */}
              <AnimatedSection animation="fadeInRight" delay={200}>
                <Card className="mb-8 shadow-lg border-0 card-hover">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-light mb-6 text-gray-900">Récapitulatif financier</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between py-2 interactive-element">
                        <span className="text-gray-600">Loyer mensuel</span>
                        <span className="font-medium text-lg">{property.price}</span>
                      </div>
                      <div className="flex justify-between py-2 interactive-element">
                        <span className="text-gray-600">Charges</span>
                        <span className="font-medium">{property.details.charges}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2 interactive-element">
                        <span className="text-gray-600">Dépôt de garantie</span>
                        <span className="font-medium">{property.details.deposit}</span>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg interactive-element">
                        <div className="flex justify-between">
                          <span className="font-medium">Total mensuel</span>
                          <span className="font-bold text-lg">
                            {Number.parseInt(property.price.replace(/[^\d]/g, "")) +
                              Number.parseInt(property.details.charges.replace(/[^\d]/g, ""))}
                            €
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              {/* Map Placeholder */}
              <AnimatedSection animation="fadeInRight" delay={400}>
                <Card className="shadow-lg border-0 card-hover">
                  <CardContent className="p-0">
                    <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center group transition-all duration-500 hover:bg-gray-300 interactive-element">
                      <div className="text-center text-gray-500 transition-all duration-300 group-hover:scale-110">
                        <MapPin className="w-12 h-12 mx-auto mb-2 transition-transform duration-300 group-hover:rotate-12 micro-interaction" />
                        <p className="transition-colors duration-300 group-hover:text-gray-700">Carte interactive</p>
                        <p className="text-sm transition-colors duration-300 group-hover:text-gray-600">
                          {property.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
