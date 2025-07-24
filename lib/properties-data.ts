export interface Property {
  id: number
  title: string
  price: string
  location: string
  type: string
  surface: string
  rooms: string
  description: string
  features: string[]
  images: string[]
  details: {
    bedrooms: number
    bathrooms: number
    floor: string
    elevator: boolean
    parking: boolean
    balcony: boolean
    furnished: boolean
    pets: boolean
    smoking: boolean
    availableFrom: string
    deposit: string
    charges: string
  }
  coordinates: {
    lat: number
    lng: number
  }
  nearby: {
    transport: string[]
    shops: string[]
    schools: string[]
  }
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Appartement moderne à Colomiers",
    price: "790€/mois",
    location: "Colomiers",
    type: "Appartement",
    surface: "65m²",
    rooms: "3 pièces",
    description:
      "Bel appartement moderne à Colomiers, idéal pour jeunes actifs ou étudiants. Proche des transports (bus, TER) et des commerces, à 15 min du centre de Toulouse. Cuisine équipée, séjour lumineux, deux chambres confortables. Colocation possible.",
    features: [
      "Proche transports",
      "Commerces à pied",
      "Cuisine équipée",
      "Internet fibre",
      "Colocation possible",
      "Balcon",
      "Parking inclus",
      "Chauffage individuel",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 2,
      bathrooms: 1,
      floor: "2ème étage",
      elevator: true,
      parking: true,
      balcony: true,
      furnished: true,
      pets: true,
      smoking: false,
      availableFrom: "01/07/2024",
      deposit: "1,200€",
      charges: "80€/mois",
    },
    coordinates: {
      lat: 43.6139,
      lng: 1.3361,
    },
    nearby: {
      transport: ["Bus 21 (2 min)", "TER Colomiers (5 min)", "Métro Basso Cambo (15 min)", "VélÔToulouse (100m)"],
      shops: ["Supermarché (3 min)", "Boulangerie (2 min)", "Pharmacie (4 min)", "Marché de Colomiers (7 min)"],
      schools: ["Université Toulouse Jean Jaurès (15 min)", "Lycée Victor Hugo (8 min)", "École primaire (5 min)"],
    },
  },
  {
    id: 2,
    title: "Studio lumineux à Bellefontaine",
    price: "520€/mois",
    location: "Bellefontaine",
    type: "Studio",
    surface: "22m²",
    rooms: "1 pièce",
    description:
      "Studio rénové et fonctionnel à Bellefontaine, parfait pour étudiant ou jeune pro. À 10 min du métro, proche commerces et campus. Meublé, internet inclus, prêt à vivre.",
    features: [
      "Proche métro",
      "Internet inclus",
      "Commerces à pied",
      "Meublé",
      "Loyer tout inclus",
      "Colocation possible",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 0,
      bathrooms: 1,
      floor: "4ème étage",
      elevator: false,
      parking: false,
      balcony: false,
      furnished: true,
      pets: false,
      smoking: false,
      availableFrom: "01/09/2024",
      deposit: "600€",
      charges: "50€/mois",
    },
    coordinates: {
      lat: 43.5672,
      lng: 1.4016,
    },
    nearby: {
      transport: ["Métro Bellefontaine (10 min)", "Bus 14 (2 min)", "VélÔToulouse (200m)"],
      shops: ["Supermarché (2 min)", "Boulangerie (1 min)", "Pharmacie (3 min)"],
      schools: ["Université Paul Sabatier (15 min)", "Lycée Bellevue (10 min)"],
    },
  },
  {
    id: 3,
    title: "Colocation moderne Toulouse centre",
    price: "410€/mois/chambre",
    location: "Toulouse Centre",
    type: "Colocation",
    surface: "90m²",
    rooms: "4 pièces",
    description:
      "Grande colocation rénovée en plein cœur de Toulouse, idéale pour étudiants ou jeunes actifs. 3 chambres, grand séjour, cuisine équipée, internet fibre. À 5 min du métro Capitole, tous commerces à pied.",
    features: [
      "Colocation possible",
      "Internet fibre",
      "Cuisine équipée",
      "Proche métro",
      "Commerces à pied",
      "Loyer tout inclus",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 3,
      bathrooms: 1,
      floor: "1er étage",
      elevator: false,
      parking: false,
      balcony: false,
      furnished: true,
      pets: false,
      smoking: false,
      availableFrom: "01/08/2024",
      deposit: "1,000€",
      charges: "60€/mois",
    },
    coordinates: {
      lat: 43.6045,
      lng: 1.4442,
    },
    nearby: {
      transport: ["Métro Capitole (5 min)", "Bus 16 (2 min)", "VélÔToulouse (50m)"],
      shops: ["Supermarché (1 min)", "Marché Victor Hugo (7 min)", "Pharmacie (2 min)"],
      schools: ["Université Toulouse 1 (10 min)", "Lycée Pierre de Fermat (8 min)"],
    },
  },
  {
    id: 4,
    title: "Loft industriel",
    price: "2,200€/mois",
    location: "Paris 10ème",
    type: "Loft",
    surface: "95m²",
    rooms: "4 pièces",
    description:
      "Exceptionnel loft industriel dans une ancienne manufacture du 10ème arrondissement. Cet espace atypique séduit par ses volumes généreux, ses hauts plafonds et son caractère unique. Les poutres métalliques apparentes, les briques rouges et les grandes verrières créent une atmosphère loft new-yorkais authentique. Idéal pour les créatifs et amateurs d'espaces originaux. Le loft dispose d'un grand espace de vie, d'une cuisine ouverte design, de deux chambres et d'une mezzanine bureau.",
    features: [
      "Plafonds 4m",
      "Poutres métalliques",
      "Verrières d'atelier",
      "Mezzanine bureau",
      "Cuisine design",
      "Dressing sur-mesure",
      "Climatisation",
      "Fibre optique",
      "Sécurité renforcée",
      "Cour privative",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 2,
      bathrooms: 2,
      floor: "Rez-de-chaussée",
      elevator: false,
      parking: false,
      balcony: false,
      furnished: false,
      pets: true,
      smoking: false,
      availableFrom: "01/04/2024",
      deposit: "4,400€",
      charges: "180€/mois",
    },
    coordinates: {
      lat: 48.8708,
      lng: 2.3628,
    },
    nearby: {
      transport: ["Métro Goncourt (4 min)", "Canal Saint-Martin (2 min)", "Bus 46, 75 (2 min)"],
      shops: ["Marché Saint-Martin (3 min)", "Boutiques Canal (1 min)", "Supermarché (5 min)"],
      schools: ["École primaire (6 min)", "Collège (8 min)", "Conservatoire (10 min)"],
    },
  },
  {
    id: 5,
    title: "Appartement familial",
    price: "1,600€/mois",
    location: "Boulogne-Billancourt",
    type: "Appartement",
    surface: "85m²",
    rooms: "4 pièces",
    description:
      "Spacieux appartement familial dans une résidence moderne de Boulogne-Billancourt. Cet appartement lumineux offre un cadre de vie idéal pour une famille avec ses trois chambres, son grand salon-séjour et sa cuisine équipée. La résidence dispose d'un parc arboré, d'une aire de jeux pour enfants et d'un gardien. Proche des écoles, des commerces et des transports, cet appartement combine confort moderne et praticité du quotidien.",
    features: [
      "Balcon filant",
      "Cuisine équipée",
      "Dressing intégré",
      "Parquet massif",
      "Climatisation",
      "Cave",
      "Parking souterrain",
      "Gardien 24h/24",
      "Parc résidentiel",
      "Aire de jeux",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 3,
      bathrooms: 2,
      floor: "5ème étage",
      elevator: true,
      parking: true,
      balcony: true,
      furnished: false,
      pets: true,
      smoking: false,
      availableFrom: "15/02/2024",
      deposit: "3,200€",
      charges: "220€/mois",
    },
    coordinates: {
      lat: 48.8414,
      lng: 2.2426,
    },
    nearby: {
      transport: ["Métro Marcel Sembat (5 min)", "Tramway T2 (3 min)", "Bus 123, 160 (2 min)"],
      shops: ["Centre commercial (4 min)", "Marché couvert (6 min)", "Pharmacie (2 min)"],
      schools: ["École maternelle (3 min)", "École primaire (4 min)", "Collège (7 min)"],
    },
  },
  {
    id: 6,
    title: "Penthouse avec terrasse",
    price: "3,500€/mois",
    location: "Paris 16ème",
    type: "Penthouse",
    surface: "140m²",
    rooms: "6 pièces",
    description:
      "Exceptionnel penthouse avec terrasse panoramique dans le prestigieux 16ème arrondissement. Cet appartement d'exception offre des prestations haut de gamme avec ses 140m² habitables et sa terrasse de 80m² avec vue imprenable sur Paris. Les finitions sont luxueuses : parquet Versailles, moulures d'époque, cheminée en marbre. La terrasse aménagée dispose d'un jacuzzi, d'un espace détente et d'un coin repas extérieur. Idéal pour une clientèle exigeante recherchant l'excellence.",
    features: [
      "Terrasse 80m²",
      "Vue panoramique",
      "Jacuzzi",
      "Cheminée marbre",
      "Parquet Versailles",
      "Moulures d'époque",
      "Dressing sur-mesure",
      "Cuisine de chef",
      "Climatisation",
      "Concierge",
    ],
    images: [
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
      "/test-1.png",
      "/test-0.png",
    ],
    details: {
      bedrooms: 3,
      bathrooms: 3,
      floor: "7ème étage (dernier)",
      elevator: true,
      parking: true,
      balcony: false,
      furnished: true,
      pets: false,
      smoking: false,
      availableFrom: "01/01/2024",
      deposit: "7,000€",
      charges: "400€/mois",
    },
    coordinates: {
      lat: 48.8647,
      lng: 2.2736,
    },
    nearby: {
      transport: ["Métro Trocadéro (8 min)", "Bus 22, 30 (3 min)", "RER C (10 min)"],
      shops: ["Avenue Victor Hugo (5 min)", "Marché Passy (7 min)", "Galeries Lafayette (6 min)"],
      schools: ["École bilingue (4 min)", "Lycée Janson (8 min)", "Université Dauphine (12 min)"],
    },
  },
]

export function getPropertyById(id: number): Property | undefined {
  return properties.find((property) => property.id === id)
}

export function getAllProperties(): Property[] {
  return properties
}
