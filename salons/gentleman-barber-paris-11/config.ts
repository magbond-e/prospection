import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/barber/hero.jpg';
import aboutImg from '../_shared/barber/about.jpg';
import gallery1Img from '../_shared/barber/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Gentleman Barber Shop',
    tagline: 'Coiffure homme et barbier rue Richard Lenoir à Paris 11e.',
    description:
      'Installé au 37 Rue Richard Lenoir dans le 11e arrondissement de Paris, Gentleman Barber Shop vous accueille du mardi au samedi pour vos coupes homme et soins de barbe.',
    logoText: 'Gentleman Barber',
  },

  contact: {
    phone: '01 83 06 04 71',
    whatsapp: '',
    email: 'gentleman_barber_shop@outlook.fr',
    address: {
      street: '37 Rue Richard Lenoir',
      postalCode: '75011',
      city: 'Paris',
    },
    mapsQuery: 'Gentleman Barber Shop, 37 Rue Richard Lenoir, 75011 Paris, France',
  },

  hours: [
    { day: 'Lundi', open: '', close: '', closed: true },
    { day: 'Mardi', open: '10:00', close: '19:00' },
    { day: 'Mercredi', open: '10:00', close: '19:00' },
    { day: 'Jeudi', open: '10:00', close: '19:00' },
    { day: 'Vendredi', open: '10:00', close: '19:00' },
    { day: 'Samedi', open: '09:00', close: '19:00' },
    { day: 'Dimanche', open: '', close: '', closed: true },
  ],

  services: [
    {
      category: 'Coupe & Barbe',
      items: [
        {
          name: 'Coupe homme',
          description: 'Coupe ciseaux ou tondeuse, dégradé net et coiffage.',
          price: 'Sur demande',
        },
        {
          name: 'Taille & entretien de barbe',
          description: 'Sculpture des lignes et soin de la barbe.',
          price: 'Sur demande',
        },
        {
          name: 'Formule coupe + barbe',
          description: 'Soin complet cheveux et barbe.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Kheireddine Jabbari', role: 'Barbier & direction' }],

  gallery: [
    { src: heroImg, alt: 'Intérieur de barber shop pour Gentleman Barber Shop Paris 11e', caption: '37 Rue Richard Lenoir · Paris 11e' },
    { src: aboutImg, alt: 'Coupe homme aux ciseaux et précision', caption: 'Coupes & dégradés' },
    { src: gallery1Img, alt: 'Accessoires traditionnels de barbier', caption: 'Taille & soin barbe' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quels sont les horaires d’ouverture ?',
      a: 'Ouvert du mardi au vendredi de 10h à 19h et le samedi de 9h à 19h (fermé le lundi et le dimanche).',
    },
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Sélectionnez un créneau sur cette page pour envoyer votre demande par e-mail ou appelez le 01 83 06 04 71.',
    },
  ],

  theme: {
    preset: 'noir-or',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Gentleman Barber Shop — Coiffure & Barbier à Paris 11e (Démo)',
    description:
      'Gentleman Barber Shop au 37 Rue Richard Lenoir, Paris 11e : coiffure homme et barbier du mardi au samedi.',
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Gentleman Barber Shop',
    siret: '85208433400014',
    publisherName: 'Kheireddine Jabbari',
    address: '37 Rue Richard Lenoir, 75011 Paris',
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
    eyebrow: 'Paris 11e · Rue Richard Lenoir',
    title: 'Gentleman Barber Shop',
    subtitle: 'Coiffure homme et barbier au 37 Rue Richard Lenoir, du mardi au samedi.',
    image: heroImg,
    imageAlt: 'Gentleman Barber Shop à Paris 11e',
  },

  about: {
    eyebrow: 'Le barber shop',
    heading: 'Tradition barbier et coupes soignées dans le 11e',
    paragraphs: [
      'Situé au 37 Rue Richard Lenoir à Paris 11e, Gentleman Barber Shop vous accueille du mardi au samedi pour des coupes masculines nettes et un entretien précis de la barbe.',
    ],
    image: aboutImg,
    imageAlt: 'Travail aux ciseaux chez Gentleman Barber Shop',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
