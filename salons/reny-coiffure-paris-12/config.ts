import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Reny Coiffure',
    tagline: 'Coiffure mixte, balayages, lissages au tanin et botox capillaire rue Taine à Paris 12e.',
    description:
      'Installé au 18 Rue Taine dans le 12e arrondissement, Reny Coiffure propose une coiffure mixte attentive, des balayages lumineux, le lissage au tanin et le botox capillaire.',
    logoText: 'Reny Coiffure',
  },

  contact: {
    phone: '',
    whatsapp: '',
    email: 'reny.coiffure@gmail.com',
    address: {
      street: '18 Rue Taine',
      postalCode: '75012',
      city: 'Paris',
    },
    mapsQuery: 'Reny Coiffure, 18 Rue Taine, 75012 Paris, France',
  },

  hours: [],

  services: [
    {
      category: 'Coupes & Techniques',
      items: [
        {
          name: 'Coupe mixte & coiffage',
          description: 'Coupe femme ou homme et mise en forme personnalisée.',
          price: 'Sur demande',
        },
        {
          name: 'Balayage lumineux',
          description: 'Nuances fondues et éclat sur mesure.',
          price: 'Sur demande',
        },
      ],
    },
    {
      category: 'Soins & Lissages',
      items: [
        {
          name: 'Lissage au tanin',
          description: 'Discipline la fibre et réduit les frisottis en souplesse.',
          price: 'Sur demande',
        },
        {
          name: 'Botox capillaire',
          description: 'Soin réparateur profond pour redonner douceur et brillance.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Renyuan Zheng', role: 'Direction & coiffure' }],

  gallery: [
    { src: heroImg, alt: 'Ambiance salon pour Reny Coiffure à Paris 12e', caption: '18 Rue Taine · Paris 12e' },
    { src: gallery1Img, alt: 'Balayage brillant et longueurs souples', caption: 'Balayages & soins' },
    { src: aboutImg, alt: 'Travail de coiffage et lissage', caption: 'Lissage tanin & botox' },
    { src: gallery2Img, alt: 'Carré texturé naturel', caption: 'Coiffure mixte' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quelles sont les spécialités du salon ?',
      a: 'Reny Coiffure réalise les coupes mixtes, balayages, lissages au tanin et soins botox capillaire.',
    },
    {
      q: 'Comment contacter le salon ?',
      a: 'Utilisez le formulaire de cette page pour envoyer votre demande de rendez-vous directement par e-mail.',
    },
  ],

  theme: {
    preset: 'nude-beige',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Reny Coiffure — Coiffure mixte, balayages & lissages à Paris 12e (Démo)',
    description:
      'Reny Coiffure au 18 Rue Taine à Paris 12e : coupes mixtes, balayages, lissages au tanin et botox capillaire.',
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Reny Coiffure',
    siret: '94774449600029',
    publisherName: 'Renyuan Zheng',
    address: '18 Rue Taine, 75012 Paris',
    hostName: 'Vercel Inc.',
  },

  sections: {
    team: true,
    gallery: true,
    beforeAfter: false,
    reviews: false,
    faq: true,
  },

  hero: {
    eyebrow: 'Paris 12e · Rue Taine',
    title: 'Reny Coiffure',
    subtitle: 'Coupes mixtes, balayages, lissages au tanin et botox capillaire dans le 12e.',
    image: heroImg,
    imageAlt: 'Salon Reny Coiffure à Paris 12e',
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Soin du cheveu et maîtrise technique rue Taine',
    paragraphs: [
      'Au 18 Rue Taine dans le 12e arrondissement, Reny Coiffure met l’accent sur la santé du cheveu grâce au lissage au tanin, au botox capillaire et aux balayages lumineux.',
    ],
    image: aboutImg,
    imageAlt: 'Soin et coiffage chez Reny Coiffure',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
