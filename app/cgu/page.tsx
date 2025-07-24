import { Card, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "Conditions Générales d'Utilisation | Suzanne Immobilier",
  description: "Conditions Générales d'Utilisation du site Suzanne Immobilier.",
}

export default function CGUPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-light mb-8 text-gray-900">Conditions Générales d'Utilisation</h1>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Préambule</h2>
              <p className="text-gray-600 mb-4">
                Les présentes Conditions Générales d'Utilisation (ci-après "CGU") régissent l'utilisation du site
                internet Suzanne Immobilier (ci-après "le Site") accessible à l'adresse www.suzanne-immobilier.fr.
              </p>
              <p className="text-gray-600 mb-4">
                L'utilisation du Site implique l'acceptation pleine et entière des présentes CGU par l'utilisateur. Si
                vous n'acceptez pas ces conditions, veuillez ne pas utiliser ce Site.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Accès au site</h2>
              <p className="text-gray-600 mb-4">
                L'accès au Site est libre et gratuit à tout utilisateur disposant d'un accès à internet. Tous les coûts
                afférents à l'accès au Site, que ce soient les frais matériels, logiciels ou d'accès à internet sont
                exclusivement à la charge de l'utilisateur.
              </p>
              <p className="text-gray-600 mb-4">
                Suzanne Immobilier se réserve le droit de refuser l'accès au Site, unilatéralement et sans notification
                préalable, à tout utilisateur ne respectant pas les présentes CGU.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Contenu du site</h2>
              <p className="text-gray-600 mb-4">
                Les informations fournies sur le Site le sont à titre informatif. Suzanne Immobilier s'efforce d'assurer
                l'exactitude et la mise à jour des informations diffusées sur le Site, dont elle se réserve le droit de
                corriger le contenu à tout moment et sans préavis.
              </p>
              <p className="text-gray-600 mb-4">
                Les photographies et descriptions des biens immobiliers sont données à titre indicatif et n'ont pas de
                valeur contractuelle. Suzanne Immobilier ne saurait être tenue responsable des erreurs ou omissions dans
                les descriptions et photographies des biens.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Propriété intellectuelle</h2>
              <p className="text-gray-600 mb-4">
                L'ensemble des éléments constituant le Site (textes, graphismes, logiciels, photographies, images,
                vidéos, sons, plans, logos, marques, etc.) ainsi que le Site lui-même, relèvent des législations
                françaises et internationales sur le droit d'auteur et la propriété intellectuelle.
              </p>
              <p className="text-gray-600 mb-4">
                Toute reproduction, représentation, utilisation ou adaptation, sous quelque forme que ce soit, de tout
                ou partie de ces éléments, y compris les applications informatiques, sans l'accord préalable et écrit
                d'Suzanne Immobilier, est strictement interdite.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Responsabilité</h2>
              <p className="text-gray-600 mb-4">
                Suzanne Immobilier ne pourra être tenue responsable des dommages directs et indirects causés au matériel
                de l'utilisateur, lors de l'accès au Site, et résultant soit de l'utilisation d'un matériel ne répondant
                pas aux spécifications techniques requises, soit de l'apparition d'un bug ou d'une incompatibilité.
              </p>
              <p className="text-gray-600 mb-4">
                Suzanne Immobilier ne pourra également être tenue responsable des dommages indirects consécutifs à
                l'utilisation du Site.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Liens hypertextes</h2>
              <p className="text-gray-600 mb-4">
                Le Site peut contenir des liens hypertextes vers d'autres sites internet. Suzanne Immobilier n'a pas la
                possibilité de vérifier le contenu des sites ainsi visités, et n'assumera en conséquence aucune
                responsabilité de ce fait.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-light mb-4 text-gray-900">Droit applicable et juridiction compétente</h2>
              <p className="text-gray-600 mb-4">
                Les présentes CGU sont régies par le droit français. En cas de litige, les tribunaux français seront
                seuls compétents.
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
