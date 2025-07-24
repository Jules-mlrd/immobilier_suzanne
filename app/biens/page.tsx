import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Search, Filter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import AnimatedSection from "@/components/animated-section"
import { getAllProperties } from "@/lib/properties-data"

export default function BiensPage() {
  const properties = getAllProperties()

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-5xl font-light mb-4 text-gray-900">Nos biens</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez notre sélection de biens d'exception disponibles à la location
            </p>
          </AnimatedSection>

          {/* Search and Filters */}
          <AnimatedSection delay={300} className="max-w-4xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <div className="grid md:grid-cols-4 gap-4 animate-stagger">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400 transition-colors duration-300" />
                  <Input
                    placeholder="Rechercher..."
                    className="pl-10 input-focus transition-all duration-300 hover:shadow-md"
                  />
                </div>
                <Select>
                  <SelectTrigger className="transition-all duration-300 hover:shadow-md input-focus">
                    <SelectValue placeholder="Type de bien" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="appartement">Appartement</SelectItem>
                    <SelectItem value="maison">Maison</SelectItem>
                    <SelectItem value="studio">Studio</SelectItem>
                    <SelectItem value="loft">Loft</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="transition-all duration-300 hover:shadow-md input-focus">
                    <SelectValue placeholder="Localisation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paris">Paris</SelectItem>
                    <SelectItem value="neuilly">Neuilly-sur-Seine</SelectItem>
                    <SelectItem value="boulogne">Boulogne-Billancourt</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-black hover:bg-gray-800 btn-hover-lift btn-ripple group">
                  <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  Filtrer
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, index) => (
              <Card
                key={property.id}
                className="group overflow-hidden border-0 shadow-lg card-hover bg-white"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.images[0] || (index % 2 === 0 ? "/test-0.png" : "/test-1.png")}
                    alt={property.title}
                    fill
                    className="object-cover card-image"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-black text-white px-3 py-1 rounded-full text-sm transition-all duration-300 group-hover:scale-105">
                      {property.type}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-medium mb-2 text-gray-900 transition-colors duration-300 group-hover:text-black">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-3 transition-colors duration-300 group-hover:text-gray-800">
                    <MapPin className="w-4 h-4 mr-1 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-4 transition-colors duration-300 group-hover:text-gray-800">
                    <span className="transition-transform duration-300 group-hover:scale-105">{property.surface}</span>
                    <span className="transition-transform duration-300 group-hover:scale-105">{property.rooms}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-light text-black transition-all duration-300 group-hover:scale-105">
                      {property.price}
                    </span>
                    <Button
                      asChild
                      variant="outline"
                      className="hover:bg-black hover:text-white transition-all duration-300 bg-transparent btn-hover-lift btn-ripple"
                    >
                      <Link href={`/biens/${property.id}`}>Voir plus</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
