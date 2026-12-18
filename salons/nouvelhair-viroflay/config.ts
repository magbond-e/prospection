import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Nouvel'Hair",
    tagline: 'Salon de coiffure de proximité rue Arthur Petit à Viroflay.',
    description:
      "Implanté rue Arthur Petit à Viroflay, Nouvel'Hair accompagne les habitants du quartier pour leurs coupes, brushings, colorations et soins capillaires.",
    logoText: "Nouvel'Hair",
  },

  contact: {
    phone: '01 39 50 43 73',
    whatsapp: '',
    email: 'manuelateixeira@orange.fr',
    address: {
      street: '1 Rue Arthur Petit',
      postalCode: '78220',
      city: 'Viroflay',
    },
    mapsQuery: "Nouvel'Hair, 1 Rue Arthur Petit, 78220 Viroflay, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Coiffage',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe femme, homme ou enfant adaptée à votre quotidien.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & mise en forme',
          description: 'Brushing souple et tenue naturelle.',
          price: 'Sur demande',
        },
        {
          name: 'Couleur & soin',
          description: 'Entretien de la nuance et protection du cheveu.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [],

  gallery: [
    { src: heroImg, alt: "Ambiance salon pour Nouvel'Hair à Viroflay", caption: '1 Rue Arthur Petit · Viroflay' },
    { src: aboutImg, alt: 'Coiffage et coupe personnalisée', caption: 'Coupes de proximité' },
    { src: gallery1Img, alt: 'Éclat de couleur naturel', caption: 'Couleur & brillance' },
    { src: gallery2Img, alt: 'Carré léger et naturel', caption: 'Style au quotidien' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Appelez le 01 39 50 43 73 ou envoyez une demande directement depuis le formulaire de cette page.',
    },
    {
      q: 'Où est situé le salon ?',
      a: 'Au 1 Rue Arthur Petit à Viroflay (78220).',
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
    title: "Nouvel'Hair — Salon de coiffure à Viroflay (Démo)",
    description: "Salon de coiffure Nouvel'Hair au 1 Rue Arthur Petit à Viroflay.",
    city: 'Viroflay',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Nouvel'Hair",
    address: '1 Rue Arthur Petit, 78220 Viroflay',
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
    eyebrow: 'Viroflay · Rue Arthur Petit',
    title: "Nouvel'Hair",
    subtitle: 'Votre salon de coiffure de proximité à Viroflay.',
    image: heroImg,
    imageAlt: "Salon Nouvel'Hair à Viroflay",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Coiffure de quartier à Viroflay',
    paragraphs: [
      "Installé au 1 Rue Arthur Petit à Viroflay, Nouvel'Hair accueille sa clientèle dans un cadre chaleureux pour des coupes faciles à vivre.",
    ],
    image: aboutImg,
    imageAlt: "Coiffage chez Nouvel'Hair à Viroflay",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
