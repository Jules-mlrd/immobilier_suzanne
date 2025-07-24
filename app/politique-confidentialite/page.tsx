import { Card, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "Politique de confidentialité | Suzanne Immobilier",
  description:
    "Politique de confidentialité de Suzanne Immobilier concernant la collecte et l'utilisation de vos données personnelles.",
}

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-light mb-8 text-gray-900">Politique de confidentialité</h1>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Introduction</h2>
              <p className="text-gray-600 mb-4">
                Suzanne Immobilier SAS s'engage à protéger votre vie privée. Cette politique de confidentialité explique
                comment nous collectons, utilisons et protégeons vos données personnelles lorsque vous utilisez notre
                site web.
              </p>
              <p className="text-gray-600 mb-4">
                En utilisant notre site, vous consentez à la collecte et à l'utilisation de vos informations
                conformément à cette politique. Si vous n'acceptez pas les termes de cette politique, veuillez ne pas
                utiliser notre site.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Données collectées</h2>
              <p className="text-gray-600 mb-4">Nous pouvons collecter les types d'informations suivants :</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                <li>
                  <strong>Informations personnelles</strong> : nom, prénom, adresse email, numéro de téléphone, adresse
                  postale lorsque vous remplissez notre formulaire de contact ou demandez des informations sur un bien.
                </li>
                <li>
                  <strong>Informations de navigation</strong> : adresse IP, type de navigateur, pages visitées, date et
                  heure de la visite, via des cookies et technologies similaires.
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Utilisation des données</h2>
              <p className="text-gray-600 mb-4">Nous utilisons vos données personnelles pour :</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                <li>Répondre à vos demandes d'information</li>
                <li>Vous contacter concernant les biens qui pourraient vous intéresser</li>
                <li>Améliorer notre site web et nos services</li>
                <li>Personnaliser votre expérience utilisateur</li>
                <li>Respecter nos obligations légales et réglementaires</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Conservation des données</h2>
              <p className="text-gray-600 mb-4">
                Nous conservons vos données personnelles aussi longtemps que nécessaire pour atteindre les finalités
                pour lesquelles elles ont été collectées, sauf si une période de conservation plus longue est requise ou
                permise par la loi.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Vos droits</h2>
              <p className="text-gray-600 mb-4">
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits
                suivants :
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                <li>Droit d'accès à vos données personnelles</li>
                <li>Droit de rectification de vos données personnelles</li>
                <li>Droit à l'effacement de vos données personnelles</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit à la portabilité des données</li>
                <li>Droit d'opposition au traitement</li>
              </ul>
              <p className="text-gray-600 mb-4">
                Pour exercer ces droits, veuillez nous contacter à l'adresse email suivante :
                privacy@immobilier-premium.fr
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">
                Modifications de la politique de confidentialité
              </h2>
              <p className="text-gray-600 mb-4">
                Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Toute
                modification sera publiée sur cette page avec une date de mise à jour.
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
