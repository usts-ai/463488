export interface Annonce {
  id: number;
  titre: string;
  prix: number;
  description: string;
  categorie: string;
  localisation: string;
  date: string;
  vendeur: string;
  images: string[];
  etat: 'Neuf' | 'Très bon état' | 'Bon état' | 'État moyen' | 'À rénover';
  vues: number;
}

export const annonces: Annonce[] = [
  {
    id: 1,
    titre: "iPhone 14 Pro - 256Go - Noir sidéral",
    prix: 899,
    description: "Vends iPhone 14 Pro en excellent état, acheté il y a 6 mois, toujours protégé par coque et verre trempé. Aucune rayure, batterie à 97%. Vendu avec boîte et accessoires d'origine.",
    categorie: "Multimédia",
    localisation: "Lyon, 69001",
    date: "27/08/2025",
    vendeur: "Emma D.",
    images: [
      "https://images.pexels.com/photos/9574437/pexels-photo-9574437.jpeg",
      "https://images.pexels.com/photos/5748725/pexels-photo-5748725.jpeg"
    ],
    etat: "Très bon état",
    vues: 283
  },
  {
    id: 2,
    titre: "Canapé d'angle convertible - Tissu gris clair",
    prix: 450,
    description: "Canapé d'angle convertible en tissu gris clair. Dimensions: 280x210cm. Peu utilisé, en excellent état. Possibilité de livraison sur Lyon et alentours (frais en supplément).",
    categorie: "Maison",
    localisation: "Villeurbanne, 69100",
    date: "26/08/2025",
    vendeur: "Luc M.",
    images: [
      "https://images.pexels.com/photos/6933860/pexels-photo-6933860.jpeg",
      "https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg"
    ],
    etat: "Très bon état",
    vues: 157
  },
  {
    id: 3,
    titre: "VTT Scott Scale 970 - Taille L",
    prix: 780,
    description: "Vends VTT Scott Scale 970, acheté en 2023. Excellent état, peu servi. Freins à disque hydrauliques, suspension RockShox, transmission Shimano 12 vitesses. Pneus neufs.",
    categorie: "Sport",
    localisation: "Grenoble, 38000",
    date: "25/08/2025",
    vendeur: "Thomas B.",
    images: [
      "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg",
      "https://images.pexels.com/photos/163407/bike-mountain-bike-mountain-forest-163407.jpeg"
    ],
    etat: "Bon état",
    vues: 124
  },
  {
    id: 4,
    titre: "Table à manger extensible - Bois massif",
    prix: 320,
    description: "Table à manger en bois massif extensible, style industriel. Dimensions: 160/220 x 90 cm. État impeccable, quelques petites marques d'usage. À venir chercher sur place.",
    categorie: "Maison",
    localisation: "Annecy, 74000",
    date: "24/08/2025",
    vendeur: "Sarah L.",
    images: [
      "https://images.pexels.com/photos/4352247/pexels-photo-4352247.jpeg",
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg"
    ],
    etat: "Bon état",
    vues: 98
  },
  {
    id: 5,
    titre: "Playstation 5 - Edition standard - 2 manettes",
    prix: 420,
    description: "PS5 edition standard avec lecteur de disque, achetée il y a 1 an. Vendue avec 2 manettes DualSense et 3 jeux (Spider-Man, God of War, Gran Turismo 7). Parfait état de fonctionnement.",
    categorie: "Multimédia",
    localisation: "Chambéry, 73000",
    date: "23/08/2025",
    vendeur: "Julien P.",
    images: [
      "https://images.pexels.com/photos/17668341/pexels-photo-17668341/free-photo-of-playstation-5-sur-etagere.jpeg",
      "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg"
    ],
    etat: "Très bon état",
    vues: 215
  },
  {
    id: 6,
    titre: "Robe de mariée - Taille 38 - Collection 2024",
    prix: 950,
    description: "Magnifique robe de mariée portée une seule fois en juin 2024. Taille 38, couleur ivoire, coupe sirène avec dentelle et perles. Valeur neuve 2500€. Nettoyée en pressing spécialisé.",
    categorie: "Mode",
    localisation: "Aix-les-Bains, 73100",
    date: "22/08/2025",
    vendeur: "Claire D.",
    images: [
      "https://images.pexels.com/photos/265720/pexels-photo-265720.jpeg",
      "https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg"
    ],
    etat: "Très bon état",
    vues: 87
  },
  {
    id: 7,
    titre: "Tondeuse à gazon thermique - Autopropulsée",
    prix: 220,
    description: "Tondeuse thermique autopropulsée Husqvarna, puissance 5.5CV, largeur de coupe 51cm. Bon état général, entretien régulier, lames affûtées récemment. Vendue car double emploi.",
    categorie: "Jardin",
    localisation: "Saint-Etienne, 42000",
    date: "21/08/2025",
    vendeur: "Michel R.",
    images: [
      "https://images.pexels.com/photos/589/garden-grass-lawn-mower.jpg",
      "https://images.pexels.com/photos/1002702/pexels-photo-1002702.jpeg"
    ],
    etat: "Bon état",
    vues: 63
  },
  {
    id: 8,
    titre: "Guitare électrique Fender Stratocaster",
    prix: 680,
    description: "Fender Stratocaster Player Series, couleur sunburst, achetée en 2022. Micros d'origine, manche érable, corps aulne. Excellente guitare pour amateur ou musicien confirmé. Vendue avec housse rigide.",
    categorie: "Instruments de musique",
    localisation: "Valence, 26000",
    date: "20/08/2025",
    vendeur: "Antoine M.",
    images: [
      "https://images.pexels.com/photos/1656066/pexels-photo-1656066.jpeg",
      "https://images.pexels.com/photos/164694/pexels-photo-164694.jpeg"
    ],
    etat: "Très bon état",
    vues: 92
  }
];

export const categories = [
  "Toutes catégories",
  "Multimédia",
  "Maison",
  "Sport",
  "Mode",
  "Jardin",
  "Instruments de musique",
  "Véhicules",
  "Immobilier",
  "Emploi",
  "Services",
  "Animaux"
];

export const localisations = [
  "Toute la France",
  "Lyon",
  "Paris",
  "Marseille",
  "Toulouse",
  "Lille",
  "Bordeaux",
  "Nantes",
  "Strasbourg",
  "Rennes",
  "Grenoble",
  "Montpellier"
];
