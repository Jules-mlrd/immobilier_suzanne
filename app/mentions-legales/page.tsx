import { Card, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "Mentions légales | Suzanne Immobilier",
  description: "Mentions légales de Suzanne Immobilier, votre agence immobilière de confiance.",
}

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-light mb-8 text-gray-900">Mentions légales</h1>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Éditeur du site</h2>
              <p className="text-gray-600 mb-4">
                Le site Suzanne Immobilier est édité par la société Suzanne Immobilier SAS, au capital de 100 000 euros,
                immatriculée au Registre du Commerce et des Sociétés de Paris sous le numéro 123 456 789.
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Siège social :</strong> 123 Avenue des Champs-Élysées, 75008 Paris, France
                <br />
                <strong>Téléphone :</strong> 01 23 45 67 89
                <br />
                <strong>Email :</strong> contact@suzanne-immobilier.fr
                <br />
                <strong>Directeur de la publication :</strong> Jean Dupont
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Hébergement</h2>
              <p className="text-gray-600 mb-4">
                Ce site est hébergé par la société Vercel Inc.
                <br />
                340 S Lemon Ave #4133
                <br />
                Walnut, CA 91789
                <br />
                États-Unis
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Propriété intellectuelle</h2>
              <p className="text-gray-600 mb-4">
                L'ensemble du contenu de ce site (structure, textes, images, logos, etc.) est la propriété exclusive
                d'Immobilier Premium SAS ou fait l'objet d'une autorisation d'utilisation. Toute reproduction,
                représentation, modification, publication, transmission, dénaturation, totale ou partielle du site ou de
                son contenu, par quelque procédé que ce soit, et sur quelque support que ce soit est interdite.
              </p>
              <p className="text-gray-600 mb-4">
                Le non-respect de cette interdiction constitue une contrefaçon pouvant engager la responsabilité civile
                et pénale du contrefacteur.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Données personnelles</h2>
              <p className="text-gray-600 mb-4">
                Les informations concernant la collecte et le traitement des données personnelles sont détaillées dans
                notre{" "}
                <a href="/politique-confidentialite" className="text-black underline hover:text-gray-700">
                  Politique de confidentialité
                </a>
                .
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Loi applicable et juridiction</h2>
              <p className="text-gray-600 mb-4">
                Les présentes mentions légales sont régies par la loi française. En cas de litige, les tribunaux
                français seront seuls compétents.
              </p>
              <p className="text-gray-600">
                Dernière mise à jour :{" "}
                {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
