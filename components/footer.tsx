import Link from "next/link"
import { HomeIcon, MapPin, Phone, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="flex items-center space-x-2 mb-6 group cursor-pointer transition-all duration-300 hover:opacity-80"
              aria-label="Retour à l'accueil"
            >
              <HomeIcon className="w-8 h-8 text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <span className="text-xl font-light group-hover:text-gray-300 transition-all duration-300">
                Suzanne Immobilier
              </span>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Votre partenaire pour trouver un logement pratique, moderne et confortable autour de Toulouse. Studios, appartements et colocs à Colomiers, Bellefontaine, Toulouse centre et quartiers proches. Simplicité, flexibilité, proximité.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                <span className="text-gray-300 text-sm">12 rue de la Colombette, 31000 Toulouse</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                <span className="text-gray-300 text-sm">05 61 23 45 67</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-gray-400" />
                <span className="text-gray-300 text-sm">contact@suzanne-immobilier.fr</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/biens" className="text-gray-300 hover:text-white transition-colors">
                  Nos biens
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-medium mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300">Location résidentielle</span>
              </li>
              <li>
                <span className="text-gray-300">Gestion locative</span>
              </li>
              <li>
                <span className="text-gray-300">Conseil immobilier</span>
              </li>
              <li>
                <span className="text-gray-300">Estimation gratuite</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Suzanne Immobilier. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/mentions-legales" className="text-gray-400 hover:text-white text-sm transition-colors">
                Mentions légales
              </Link>
              <Link
                href="/politique-confidentialite"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Politique de confidentialité
              </Link>
              <Link href="/cgu" className="text-gray-400 hover:text-white text-sm transition-colors">
                CGU
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
