import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Le Nombre d'Or",
    tagline: 'Salon de coiffure de quartier dans le 14e arrondissement de Paris (Alésia / Porte d’Orléans).',
    description:
      "Situé rue Beaunier dans le 14e arrondissement de Paris, Le Nombre d'Or vous reçoit pour vos coupes, brushings, colorations et soins capillaires.",
    logoText: "Le Nombre d'Or",
  },

  contact: {
    phone: '09 53 16 05 49',
    whatsapp: '',
    email: 'salonlenombredor@gmail.com',
    address: {
      street: '21 Rue Beaunier',
      postalCode: '75014',
      city: 'Paris',
    },
    mapsQuery: "Le Nombre d'Or, 21 Rue Beaunier, 75014 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Coiffage',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe femme ou homme et mise en forme adaptée à votre cheveu.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & soin',
          description: 'Mise en mouvement souple et soin nourrissant.',
          price: 'Sur demande',
        },
        {
          name: 'Coloration & technique',
          description: 'Conseil teinte et entretien lumineux.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [],

  gallery: [
    { src: heroImg, alt: "Espace coiffure lumineux pour Le Nombre d'Or Paris 14e", caption: '21 Rue Beaunier · Paris 14e' },
    { src: aboutImg, alt: 'Soin du mouvement capillaire', caption: 'Coupes & coiffage' },
    { src: gallery1Img, alt: 'Couleur naturelle et brillance', caption: 'Coloration & lumière' },
    { src: gallery2Img, alt: 'Carré structuré et souple', caption: 'Style sur mesure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Vous pouvez contacter le salon par téléphone au 09 53 16 05 49 ou envoyer votre demande via le formulaire de cette page.',
    },
    {
      q: 'Où se trouve le salon ?',
      a: 'Le salon vous accueille au 21 Rue Beaunier dans le 14e arrondissement (secteur Alésia / Porte d’Orléans).',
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
    title: "Le Nombre d'Or — Salon de coiffure à Paris 14e (Démo)",
    description:
      "Le Nombre d'Or au 21 Rue Beaunier, Paris 14e : salon de coiffure secteur Alésia / Porte d’Orléans.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Le Nombre d'Or",
    siret: '83354590800018',
    address: '21 Rue Beaunier, 75014 Paris',
    hostName: 'Vercel Inc.',
  },

  sections: {
    team: false,
    gallery: true,
    beforeAfter: false,
    reviews: false,
    faq: true,
  },

  hero: {
    eyebrow: 'Paris 14e · Alésia / Porte d’Orléans',
    title: "Le Nombre d'Or",
    subtitle: 'Coiffure, coupes sur mesure et accueil de proximité rue Beaunier.',
    image: heroImg,
    imageAlt: "Salon Le Nombre d'Or à Paris 14e",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Un salon de quartier au cœur du 14e',
    paragraphs: [
      "Installé au 21 Rue Beaunier entre Alésia et Porte d’Orléans, Le Nombre d'Or accompagne votre routine capillaire avec des prestations adaptées à vos envies.",
    ],
    image: aboutImg,
    imageAlt: "Coiffage et coupe au salon Le Nombre d'Or",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
