import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/barber/hero.jpg';
import aboutImg from '../_shared/barber/about.jpg';
import gallery1Img from '../_shared/barber/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Barber Shop Samy Coiffure',
    tagline: 'Barbier et coiffure homme au centre de Saint-Denis : dégradés précis et entretien de barbe.',
    description:
      'Situé rue Gabriel Péri au cœur de Saint-Denis, Barber Shop Samy Coiffure vous accueille pour vos dégradés, coupes hommes et soins de barbe.',
    logoText: 'Samy Coiffure',
  },

  contact: {
    phone: '06 05 96 05 75',
    whatsapp: '33605960575',
    email: 'samy.coiffure93@gmail.com',
    address: {
      street: '37 Rue Gabriel Péri',
      postalCode: '93200',
      city: 'Saint-Denis',
    },
    mapsQuery: 'Barber Shop Samy Coiffure, 37 Rue Gabriel Péri, 93200 Saint-Denis, France',
  },

  hours: [],

  services: [
    {
      category: 'Coiffure Homme & Barbe',
      items: [
        {
          name: 'Coupe homme & dégradé',
          description: 'Dégradé à blanc, classique ou coiffage ciseaux.',
          price: 'Sur demande',
        },
        {
          name: 'Taille & tracé de barbe',
          description: 'Contours nets et entretien complet de la barbe.',
          price: 'Sur demande',
        },
        {
          name: 'Formule coupe + barbe',
          description: 'Prestation complète cheveux et barbe en un seul rendez-vous.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Ali Bougharara', role: 'Barbier & direction' }],

  gallery: [
    { src: heroImg, alt: 'Intérieur barber shop pour Samy Coiffure à Saint-Denis', caption: '37 Rue Gabriel Péri · Saint-Denis' },
    { src: aboutImg, alt: 'Coupe et dégradé de précision', caption: 'Dégradés & coupes homme' },
    { src: gallery1Img, alt: 'Outils de barbier traditionnels et serviettes', caption: 'Taille & soin barbe' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment contacter ou réserver rapidement ?',
      a: 'Vous pouvez écrire directement sur WhatsApp via le bouton dédié ou appeler le 06 05 96 05 75.',
    },
    {
      q: 'Où se trouve le barber shop ?',
      a: 'Au 37 Rue Gabriel Péri, au centre de Saint-Denis (93200).',
    },
  ],

  theme: {
    preset: 'noir-or',
  },

  booking: {
    mode: 'whatsapp',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Barber Shop Samy Coiffure — Coiffure Homme & Barbier à Saint-Denis (Démo)',
    description:
      'Barber Shop Samy Coiffure au 37 Rue Gabriel Péri à Saint-Denis : coupes homme, dégradés et taille de barbe.',
    city: 'Saint-Denis',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Barber Shop Samy Coiffure',
    siret: '49062713000019',
    publisherName: 'Ali Bougharara',
    address: '37 Rue Gabriel Péri, 93200 Saint-Denis',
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
    eyebrow: 'Saint-Denis · Rue Gabriel Péri',
    title: 'Samy Coiffure',
    subtitle: 'Dégradés soignés, coupes homme et barbe au centre de Saint-Denis.',
    image: heroImg,
    imageAlt: 'Barber Shop Samy Coiffure à Saint-Denis',
  },

  about: {
    eyebrow: 'Le barber shop',
    heading: 'Précision du geste au cœur de Saint-Denis',
    paragraphs: [
      'Installé au 37 Rue Gabriel Péri à Saint-Denis, Barber Shop Samy Coiffure est dédié à la coiffure masculine, aux dégradés nets et à l’entretien de la barbe.',
    ],
    image: aboutImg,
    imageAlt: 'Travail de précision coiffure homme et barbe',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
