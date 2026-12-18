import type { SalonConfig } from '../../src/types/salon';
import heroImg from './images/hero.webp';
import aboutImg from './images/about.webp';
import gallery1Img from './images/gallery-1.webp';
import gallery2Img from './images/gallery-2.webp';
import team1Img from './images/team-1.webp';
import team2Img from './images/team-2.webp';

/**
 * Configuration de démonstration : « Atelier Maison Lumière » (Lyon).
 * Toutes les valeurs fictives ci-dessous servent uniquement d'exemple pour le template.
 */
export const salonConfig: SalonConfig = {
  identity: {
    name: 'Atelier Maison Lumière',
    tagline:
      'Coiffure d’auteur, coupes sur mesure et balayage naturel au cœur d’Ainay, à Lyon.',
    description:
      'Installé dans un ancien atelier baigné de lumière rue Auguste Comte, notre salon prend le temps d’écouter votre cheveu. Chaque rendez-vous débute par un diagnostic précis de votre texture, de votre implantation et de votre rythme de vie pour imaginer une coupe facile à vivre et une couleur qui évolue avec douceur.',
    logoText: 'Maison Lumière',
  },

  contact: {
    phone: '04 78 00 12 34',
    whatsapp: '33600001234',
    email: 'bonjour@maisonlumiere-exemple.fr',
    address: {
      street: '18 Rue Auguste Comte',
      postalCode: '69002',
      city: 'Lyon',
    },
    mapsQuery: '18 Rue Auguste Comte, 69002 Lyon, France',
    instagram: 'https://instagram.com/ateliermaisonlumiere.exemple',
    facebook: 'https://facebook.com/ateliermaisonlumiere.exemple',
  },

  hours: [
    { day: 'Lundi', open: '', close: '', closed: true },
    { day: 'Mardi', open: '09:30', close: '19:00' },
    { day: 'Mercredi', open: '09:30', close: '19:00' },
    {
      day: 'Jeudi',
      open: '10:00',
      close: '20:30',
      note: 'Nocturne jusqu’à 20h30',
    },
    { day: 'Vendredi', open: '09:30', close: '19:00' },
    { day: 'Samedi', open: '09:00', close: '18:00' },
    { day: 'Dimanche', open: '', close: '', closed: true },
  ],

  services: [
    {
      category: 'Coupe & Coiffage',
      items: [
        {
          name: 'Coupe Signature Femme',
          description:
            'Diagnostic morphologique, bain relaxant, coupe sur mesure et coiffage naturel.',
          price: 62,
          duration: 60,
        },
        {
          name: 'Coupe Transformation',
          description:
            'Changement de ligne complet avec étude de volume et conseils d’entretien au quotidien.',
          price: 75,
          duration: 75,
        },
        {
          name: 'Coupe Homme',
          description:
            'Coupe ciseaux ou tondeuse, shampoing massant et finitions soignées.',
          price: 38,
          duration: 45,
        },
        {
          name: 'Brushing Souple & Mouvement',
          description:
            'Mise en forme aérienne ou wavy naturel sur cheveux propres et soignés.',
          price: 42,
          duration: 45,
        },
      ],
    },
    {
      category: 'Couleur & Lumière',
      items: [
        {
          name: 'Balayage Lumière Sur Mesure',
          description:
            'Éclaircissement fondu sans démarcation, patine gloss et soin protecteur de fibre.',
          price: 'À partir de 135 €',
          duration: 150,
        },
        {
          name: 'Coloration Végétale & Douceur',
          description:
            'Formule sans ammoniaque pour couvrir en transparence et préserver l’éclat.',
          price: 78,
          duration: 90,
        },
        {
          name: 'Patine & Gloss Miroir',
          description:
            'Neutralisation des reflets indésirables et voile de brillance entre deux balayages.',
          price: 48,
          duration: 45,
        },
      ],
    },
    {
      category: 'Soins Profonds',
      items: [
        {
          name: 'Rituel Botanique Réparateur',
          description:
            'Massage crânien prolongé, masque sur mesure sous vapeur tiède et massage nuque.',
          price: 45,
          duration: 30,
        },
        {
          name: 'Soin Kératine & Brillance',
          description:
            'Discipline les frisottis tout en conservant le mouvement naturel du cheveu.',
          price: 'Sur devis',
          duration: 90,
        },
      ],
    },
  ],

  team: [
    {
      name: 'Camille Rochefort',
      role: 'Fondatrice & Directrice artistique',
      photo: team1Img,
      bio: 'Spécialisée dans les coupes architecturales qui vieillissent bien sans mise en plis complexe.',
    },
    {
      name: 'Thomas Vasseur',
      role: 'Coloriste & Balayage sur mesure',
      photo: team2Img,
      bio: 'Adepte des fondus lumineux et des nuances chaudes adaptées à la carnation.',
    },
    {
      name: 'Léa Montel',
      role: 'Coiffeuse styliste',
      bio: 'Passionnée par les cheveux texturés, les carrés flous et les rituels de soin.',
    },
  ],

  gallery: [
    {
      src: gallery1Img,
      alt: 'Balayage blond miel lumineux et ondulations souples',
      caption: 'Balayage lumière & gloss miel',
    },
    {
      src: heroImg,
      alt: 'Intérieur lumineux de l’Atelier Maison Lumière à Lyon',
      caption: 'L’espace coupe rue Auguste Comte',
    },
    {
      src: gallery2Img,
      alt: 'Carré flou naturel avec frange légère',
      caption: 'Carré texturé & frange rideau',
    },
    {
      src: aboutImg,
      alt: 'Travail de coupe et coiffage à la main en lumière naturelle',
      caption: 'Travail de texture à la main',
    },
  ],

  // Exemple de comparateur avant / après (s'affiche automatiquement dès qu'une paire est renseignée)
  beforeAfter: [],

  reviews: [
    {
      author: 'Claire D.',
      text: 'Un accueil apaisant et une écoute rare. Camille a tout de suite compris ce que je voulais pour mon carré, il se place tout seul le matin.',
      rating: 5,
      source: 'Avis Google (exemple)',
    },
    {
      author: 'Marion B.',
      text: 'Le balayage réalisé par Thomas reste lumineux même trois mois après, sans effet racine marqué. On prend vraiment le temps de bien faire.',
      rating: 5,
      source: 'Avis Google (exemple)',
    },
    {
      author: 'Julien R.',
      text: 'Salon très agréable dans le quartier d’Ainay, ponctuel, lumineux et sans précipitation. Je recommande sans hésiter.',
      rating: 5,
      source: 'Avis Google (exemple)',
    },
  ],

  faq: [
    {
      q: 'Comment se déroule un premier rendez-vous ?',
      a: 'Nous commençons toujours par dix minutes d’échange autour de vos envies, de votre routine de coiffage et de l’historique de vos cheveux afin d’établir un diagnostic clair avant de passer au bac.',
    },
    {
      q: 'Quels produits utilisez-vous au salon ?',
      a: 'Nous travaillons avec des gammes formulées sans sulfates agressifs ni silicones occlusifs, privilégiant des actifs végétaux doux pour le cuir chevelu.',
    },
    {
      q: 'Puis-je venir pour un devis couleur avant de réserver ?',
      a: 'Oui, nous proposons un diagnostic gratuit de 10 minutes sur simple demande par WhatsApp ou téléphone afin d’estimer la durée et le tarif adaptés.',
    },
    {
      q: 'Quel est le délai pour modifier ou annuler un rendez-vous ?',
      a: 'Nous vous remercions de nous prévenir au moins 24 heures à l’avance afin de pouvoir proposer le créneau à une autre personne.',
    },
  ],

  theme: {
    preset: 'nude-beige',
    headingFont: 'Cormorant Garamond',
    bodyFont: 'DM Sans',
  },

  booking: {
    mode: 'whatsapp',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Atelier Maison Lumière — Coiffeur créateur à Lyon 2e (Démo)',
    description:
      'Salon de coiffure à Lyon Ainay : coupes sur mesure, balayage naturel et soins capillaires profonds. Demandez votre rendez-vous en ligne.',
    city: 'Lyon',
    ogImage: heroImg,
    noindex: true,
    priceRange: '€€',
  },

  legal: {
    companyName: 'Atelier Maison Lumière (Démonstration)',
    legalForm: 'SASU',
    publisherName: 'Camille Rochefort',
    address: '18 Rue Auguste Comte, 69002 Lyon',
    hostName: 'Vercel Inc.',
  },

  sections: {
    team: true,
    gallery: true,
    beforeAfter: true,
    reviews: true,
    faq: true,
  },

  hero: {
    eyebrow: 'Lyon 2e · Quartier d’Ainay',
    title: 'Atelier Maison Lumière',
    subtitle:
      'Coiffure d’auteur, coupes sur mesure et balayage naturel pensés pour durer.',
    image: heroImg,
    imageAlt: 'Intérieur lumineux du salon de coiffure Atelier Maison Lumière à Lyon',
  },

  about: {
    eyebrow: 'L’esprit de la maison',
    heading: 'Prendre le temps d’écouter chaque cheveu',
    paragraphs: [
      'Installé dans un ancien atelier baigné de lumière rue Auguste Comte, notre salon cultive un rythme calme, loin des chaînes standardisées.',
      'Chaque rendez-vous débute par un diagnostic attentif de votre texture, de votre implantation et de votre manière de vous coiffer chez vous, pour un résultat fluide dès le premier matin.',
    ],
    image: aboutImg,
    imageAlt: 'Coiffeuse travaillant le mouvement naturel d’une chevelure châtain',
    stats: [
      { value: 12, suffix: ' ans', label: 'd’expérience en atelier' },
      { value: 45, suffix: ' min', label: 'minimum par rendez-vous' },
      { value: 3, label: 'artisans coiffeurs dédiés' },
    ],
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};

