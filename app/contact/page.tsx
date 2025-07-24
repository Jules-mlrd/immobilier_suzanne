import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import AnimatedSection from "@/components/animated-section"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h1 className="text-5xl font-light mb-4 text-gray-900">Contactez-nous</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection animation="fadeInLeft">
              <Card className="shadow-lg border-0 card-hover">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-light mb-6 text-gray-900">Envoyez-nous un message</h2>
                  <form className="space-y-6 animate-stagger">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          Prénom *
                        </label>
                        <Input
                          id="firstName"
                          placeholder="Votre prénom"
                          required
                          className="input-focus transition-all duration-300 hover:shadow-md"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Nom *
                        </label>
                        <Input
                          id="lastName"
                          placeholder="Votre nom"
                          required
                          className="input-focus transition-all duration-300 hover:shadow-md"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        required
                        className="input-focus transition-all duration-300 hover:shadow-md"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="01 23 45 67 89"
                        className="input-focus transition-all duration-300 hover:shadow-md"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Sujet
                      </label>
                      <Input
                        id="subject"
                        placeholder="Objet de votre demande"
                        className="input-focus transition-all duration-300 hover:shadow-md"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Décrivez votre demande..."
                        rows={6}
                        required
                        className="input-focus transition-all duration-300 hover:shadow-md resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-black hover:bg-gray-800 py-3 text-lg btn-hover-lift btn-ripple group"
                    >
                      <Mail className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                      Envoyer le message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Contact Info */}
            <div className="space-y-8">
              <AnimatedSection animation="fadeInRight" delay={200}>
                <Card className="shadow-lg border-0 card-hover">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-light mb-6 text-gray-900">Nos coordonnées</h3>
                    <div className="space-y-6 animate-stagger">
                      <div className="flex items-start group">
                        <MapPin className="w-6 h-6 text-gray-600 mr-4 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:text-black" />
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1 transition-colors duration-300 group-hover:text-black">
                            Adresse
                          </h4>
                          <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                            123 Avenue des Champs-Élysées
                            <br />
                            75008 Paris, France
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start group">
                        <Phone className="w-6 h-6 text-gray-600 mr-4 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:text-black" />
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1 transition-colors duration-300 group-hover:text-black">
                            Téléphone
                          </h4>
                          <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                            01 23 45 67 89
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start group">
                        <Mail className="w-6 h-6 text-gray-600 mr-4 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:text-black" />
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1 transition-colors duration-300 group-hover:text-black">
                            Email
                          </h4>
                          <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                            contact@immobilier-premium.fr
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start group">
                        <Clock className="w-6 h-6 text-gray-600 mr-4 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:text-black" />
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1 transition-colors duration-300 group-hover:text-black">
                            Horaires
                          </h4>
                          <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                            Lundi - Vendredi: 9h00 - 19h00
                            <br />
                            Samedi: 9h00 - 17h00
                            <br />
                            Dimanche: Fermé
                          </p>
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
                    <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center group transition-all duration-500 hover:bg-gray-300">
                      <div className="text-center text-gray-500 transition-all duration-300 group-hover:scale-110">
                        <MapPin className="w-12 h-12 mx-auto mb-2 transition-transform duration-300 group-hover:rotate-12" />
                        <p className="transition-colors duration-300 group-hover:text-gray-700">Plan interactif</p>
                        <p className="text-sm transition-colors duration-300 group-hover:text-gray-600">
                          123 Avenue des Champs-Élysées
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
