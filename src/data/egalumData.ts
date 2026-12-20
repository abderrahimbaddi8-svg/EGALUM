export const COMPANY_INFO = {
  name: 'Société EGALUM SARL AU',
  shortName: 'EGALUM',
  tagline: 'Menuiserie Aluminium, Vitrage, Inox & Construction',
  phoneDisplay: '+212 666 607 145',
  phoneHref: 'tel:+212666607145',
  landlineDisplay: '05 25 60 71 45',
  landlineHref: 'tel:+212525607145',
  whatsappNumber: '212666607145',
  email: 'steegalum@gmail.com',
  emailHref: 'mailto:steegalum@gmail.com',
  branchesSummary: 'Imintanout • Chichaoua • Marrakech',
  coverage: 'Intervention dans toutes les villes du Maroc',
  experience: '+10 ans d’expérience',
  hours: 'Lun – Sam : 08h30 – 19h00',
  qualificationTitle: "Entreprise Qualifiée & Classée (Ministère de l'Équipement)",
  qualifications: [
    {
      sector: 'Secteur L : Classe 3',
      detail: 'Menuiserie Aluminium, Métallique & Vitrage',
    },
    {
      sector: 'Secteur A : Classe 5',
      detail: 'Construction & Travaux Divers',
    },
  ],
  socials: {
    facebook: 'https://www.facebook.com/badi.abderahim/',
    tiktok: 'https://www.tiktok.com/@ste_egalum_baddi_abdo',
    pinterest: 'https://www.pinterest.com/',
  },
};

export const CERTIFIED_PROFILES = [
  'Aluminium du Maroc',
  'Sepalumic',
  'Strugal',
  'Exlabesa',
  'Schüco',
];

export const IMAGES = {
  heroFacade: '/src/assets/images/egalum_hero_facade_1797723184141.jpg',
  moustiquaire: '/src/assets/images/egalum_moustiquaire_detail_1797723183058.jpg',
  slidingWindow: '/src/assets/images/egalum_sliding_window_1797723184439.jpg',
  curtainWall: '/src/assets/images/egalum_curtain_wall_1797723185610.jpg',
  workshop: '/src/assets/images/egalum_workshop_craft_1797723186495.jpg',
  doors: '/src/assets/images/egalum_pergola_doors_1797723187399.jpg',
};

export type ProductId =
  | 'moustiquaire'
  | 'fenetre'
  | 'double-vitrage'
  | 'facade'
  | 'inox';

export interface CalculatorProduct {
  id: ProductId;
  shortLabel: string;
  name: string;
  basePricePerM2: number;
  spec: string;
  defaultWidthM: number;
  defaultHeightM: number;
  image: string;
}

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  {
    id: 'moustiquaire',
    shortLabel: 'Moustiquaire',
    name: 'Moustiquaire Aluminium de Luxe',
    basePricePerM2: 500,
    spec: 'Offre spéciale · Cadre aluminium robuste, étanche et facile à manipuler',
    defaultWidthM: 1.4,
    defaultHeightM: 1.5,
    image: IMAGES.moustiquaire,
  },
  {
    id: 'fenetre',
    shortLabel: 'Fenêtre Alu',
    name: 'Fenêtre Aluminium',
    basePricePerM2: 1200,
    spec: 'Profilés certifiés (Aluminium du Maroc, Sepalumic, Strugal, Exlabesa, Schüco)',
    defaultWidthM: 1.6,
    defaultHeightM: 1.5,
    image: IMAGES.slidingWindow,
  },
  {
    id: 'double-vitrage',
    shortLabel: 'Double Vitrage',
    name: 'Double Vitrage Isolant',
    basePricePerM2: 1600,
    spec: 'Isolation thermique et phonique renforcée · Villas & résidences',
    defaultWidthM: 1.8,
    defaultHeightM: 2.1,
    image: IMAGES.slidingWindow,
  },
  {
    id: 'facade',
    shortLabel: 'Façade Vitrée',
    name: 'Façade Vitrée & Mur-Rideau',
    basePricePerM2: 1800,
    spec: 'Verre trempé de haute sécurité · Bâtiments commerciaux & bureaux',
    defaultWidthM: 4.0,
    defaultHeightM: 3.0,
    image: IMAGES.curtainWall,
  },
  {
    id: 'inox',
    shortLabel: 'Garde-corps Inox',
    name: 'Garde-corps Inox & Verre Design',
    basePricePerM2: 1400,
    spec: 'Acier inoxydable et verre sécurit · Escaliers, terrasses et balcons',
    defaultWidthM: 3.0,
    defaultHeightM: 1.0,
    image: IMAGES.doors,
  },
];

export interface FinishOption {
  id: string;
  label: string;
  swatchHex: string;
  extraPerM2: number;
}

export const FINISH_OPTIONS: FinishOption[] = [
  { id: 'blanc', label: 'Blanc Pur', swatchHex: '#F1F5F9', extraPerM2: 0 },
  { id: 'anthracite', label: 'Gris Anthracite', swatchHex: '#334155', extraPerM2: 0 },
  { id: 'noir', label: 'Noir Mat', swatchHex: '#111827', extraPerM2: 0 },
  { id: 'bois', label: 'Effet Bois', swatchHex: '#7C5333', extraPerM2: 120 },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  startingPrice: string;
  image: string;
  alt: string;
  calculatorProductId: ProductId;
  specs: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'moustiquaires',
    index: '01',
    title: 'Moustiquaire Aluminium de Luxe',
    subtitle: 'Robustes, étanches & faciles à manipuler',
    description:
      'Protégez votre maison des insectes avec élégance grâce à nos moustiquaires en aluminium robustes, étanches et durables. Installation rapide à Imintanout, Chichaoua, Marrakech et régions.',
    startingPrice: '500 DH/m²',
    image: IMAGES.moustiquaire,
    alt: 'Moustiquaire aluminium plissée installée sur une fenêtre moderne',
    calculatorProductId: 'moustiquaire',
    specs: [
      'Prix spécial : 500 DH/m²',
      'Toile fibre de verre anti-UV et joints étanches',
      'Pose rapide sur mesure',
    ],
  },
  {
    id: 'fenetres',
    index: '02',
    title: 'Menuiserie Aluminium & Double Vitrage',
    subtitle: 'Secteur L · Classe 3',
    description:
      'Réalisation et installation de fenêtres et portes en aluminium haute qualité avec isolation thermique et phonique pour villas, appartements et locaux commerciaux partout au Maroc.',
    startingPrice: '1 200 – 1 600 DH/m²',
    image: IMAGES.slidingWindow,
    alt: 'Grande baie vitrée coulissante en aluminium noir dans un salon moderne',
    calculatorProductId: 'fenetre',
    specs: [
      'Aluminium du Maroc, Sepalumic, Strugal, Exlabesa, Schüco',
      'Fenêtre Aluminium (1 200 DH/m²) & Double Vitrage (1 600 DH/m²)',
      'Isolation thermique et phonique certifiée',
    ],
  },
  {
    id: 'facades',
    index: '03',
    title: 'Façade Vitrée & Construction',
    subtitle: 'Secteur A : Classe 5 · Bâtiments & Magasins',
    description:
      'Donnez une touche moderne et professionnelle à votre bâtiment commercial ou bureau avec nos façades vitrées en verre trempé haute sécurité et nos travaux de construction divers.',
    startingPrice: '1 800 DH/m²',
    image: IMAGES.curtainWall,
    alt: 'Façade vitrée moderne en mur-rideau aluminium réfléchissant le ciel bleu',
    calculatorProductId: 'facade',
    specs: [
      'Verre trempé et feuilleté de haute sécurité',
      'Étude, fabrication et pose sur mesure',
      'Construction & Travaux Divers (Classe 5)',
    ],
  },
  {
    id: 'menuiserie-inox',
    index: '04',
    title: 'Garde-corps Inox & Verre Design',
    subtitle: 'Escaliers · Terrasses · Balcons',
    description:
      'Fabrication et pose de garde-corps en acier inoxydable (Inox) et verre sécurit. Résistance maximale, finition brillante et design élégant pour vos espaces intérieurs et extérieurs.',
    startingPrice: '1 400 DH/m²',
    image: IMAGES.doors,
    alt: 'Garde-corps design et porte contemporaine en finition métallique et verre sécurit',
    calculatorProductId: 'inox',
    specs: [
      'Acier inoxydable 304/316 finition brillante ou brossée',
      'Association Inox et verre sécurit',
      'Résistance maximale et entretien minimal',
    ],
  },
];

export interface VideoShowcaseItem {
  id: string;
  title: string;
  location: string;
  duration: string;
  category: string;
  areaLabel: string;
  summary: string;
  thumbnail: string;
  alt: string;
  highlights: { time: string; label: string; detail: string }[];
  calculatorProductId: ProductId;
}

export const VIDEO_SHOWCASE: VideoShowcaseItem[] = [
  {
    id: 'vid-marrakech-villa',
    title: 'Façade vitrée panoramique pour villa contemporaine',
    location: 'Marrakech',
    duration: '01:45',
    category: 'Façades Vitrées',
    areaLabel: '86 m² posés',
    summary:
      'Installation complète d’un mur-rideau aluminium anthracite et de baies coulissantes toute hauteur pour maximiser la vue tout en limitant la chaleur.',
    thumbnail: IMAGES.heroFacade,
    alt: 'Vue architecturale d’une villa illuminée avec façade vitrée en aluminium',
    calculatorProductId: 'facade',
    highlights: [
      { time: '00:00', label: 'Prise de cotes laser', detail: 'Relevé millimétrique de la structure porteuse.' },
      { time: '00:38', label: 'Assemblage des montants', detail: 'Fixation des profilés aluminium anthracite renforcés.' },
      { time: '01:12', label: 'Pose des vitrages', detail: 'Vitrage double isolation à contrôle solaire.' },
    ],
  },
  {
    id: 'vid-moustiquaire-pose',
    title: 'Démonstration : Moustiquaire Aluminium de Luxe',
    location: 'Chichaoua',
    duration: '01:12',
    category: 'Moustiquaires',
    areaLabel: '500 DH/m²',
    summary:
      'Aperçu de la fluidité d’ouverture d’une moustiquaire plissée sur mesure intégrée sur une menuiserie existante sans dégradation du cadre.',
    thumbnail: IMAGES.moustiquaire,
    alt: 'Démonstration d’une moustiquaire aluminium de luxe sur fenêtre',
    calculatorProductId: 'moustiquaire',
    highlights: [
      { time: '00:00', label: 'Ajustement du cadre', detail: 'Coupe d’onglet précise aux dimensions exactes.' },
      { time: '00:26', label: 'Test de coulissement', detail: 'Ouverture à un doigt et maintien sans rebond.' },
      { time: '00:54', label: 'Rendu final', detail: 'Intégration discrète et ventilation préservée.' },
    ],
  },
  {
    id: 'vid-imintanout-atelier',
    title: 'Dans les coulisses de notre atelier de fabrication',
    location: 'Imintanout',
    duration: '02:08',
    category: 'Atelier',
    areaLabel: 'Sur mesure',
    summary:
      'Découpe de précision, contrôle d’équerrage et assemblage des cadres avant expédition et pose sur chantier par nos équipes techniques.',
    thumbnail: IMAGES.workshop,
    alt: 'Artisan dans l’atelier EGALUM vérifiant l’équerrage d’un châssis aluminium',
    calculatorProductId: 'fenetre',
    highlights: [
      { time: '00:00', label: 'Sélection des profilés', detail: 'Barres extrudées certifiées et stockées à plat.' },
      { time: '00:49', label: 'Découpe & sertissage', detail: 'Assemblage mécanique rigoureux des angles à 45°.' },
      { time: '01:36', label: 'Contrôle qualité', detail: 'Vérification des dimensions, joints et quincaillerie.' },
    ],
  },
];

export interface AgencyLocation {
  id: string;
  city: string;
  role: string;
  address: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  landline: string;
  hours: string;
  services: string;
}

export const AGENCIES: AgencyLocation[] = [
  {
    id: 'imintanout',
    city: 'Imintanout',
    role: 'Siège & Atelier Principal',
    address: 'Zone Industrielle, Imintanout',
    phone: '+212 665 607 145',
    phoneHref: 'tel:+212665607145',
    whatsappNumber: '212665607145',
    landline: '05 25 60 71 45',
    hours: 'Lun – Sam : 08h30 – 19h00',
    services: 'Fabrication sur mesure, menuiserie aluminium, Inox, vente d’accessoires et construction',
  },
  {
    id: 'chichaoua',
    city: 'Chichaoua',
    role: 'Agence & Showroom',
    address: 'Zone Industrielle, Chichaoua',
    phone: '+212 666 607 145',
    phoneHref: 'tel:+212666607145',
    whatsappNumber: '212666607145',
    landline: '05 25 60 71 45',
    hours: 'Lun – Sam : 08h30 – 18h30',
    services: 'Exposition profilés certifiés, moustiquaires de luxe et devis gratuits',
  },
  {
    id: 'marrakech',
    city: 'Marrakech',
    role: 'Agence Projets & Façades',
    address: 'Quartier Industriel Sidi Ghanem, Marrakech',
    phone: '+212 666 607 145',
    phoneHref: 'tel:+212666607145',
    whatsappNumber: '212666607145',
    landline: '05 25 60 71 45',
    hours: 'Lun – Sam : 08h30 – 18h30',
    services: 'Villas, façades vitrées, murs-rideaux, construction et grands chantiers',
  },
];

export function formatDH(value: number): string {
  return `${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} DH`;
}
