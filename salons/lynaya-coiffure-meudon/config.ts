import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Lyn'aya Coiffure",
    tagline: 'Coupes, balayages et éclaircissements sur mesure à Meudon.',
    description:
      "Au cœur de Meudon, Lyn'aya Coiffure accompagne une clientèle fidèle grâce à des coupes maîtrisées et des techniques de balayage et d'éclaircissement lumineuses.",
    logoText: "Lyn'aya Coiffure",
  },

  contact: {
    phone: '01 45 34 00 81',
    whatsapp: '',
    email: 'lynayacoiffure@gmail.com',
    address: {
      street: '1 Avenue Louvois / 72 Avenue Jean Jaurès',
      postalCode: '92190',
      city: 'Meudon',
    },
    mapsQuery: "Lyn'aya Coiffure, 72 Avenue Jean Jaurès, 92190 Meudon, France",
  },

  hours: [],

  services: [
    {
      category: 'Coupes & Techniques',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe personnalisée avec diagnostic préalable.',
          price: 'Sur demande',
        },
        {
          name: 'Balayage & éclaircissement',
          description: 'Fondus lumineux et nuances adaptées à votre base naturelle.',
          price: 'Sur demande',
        },
        {
          name: 'Soin & brushing',
          description: 'Protection de la fibre après technique et coiffage souple.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Julie Benhari', role: 'Direction & coiffure' }],

  gallery: [
    { src: heroImg, alt: "Ambiance salon pour Lyn'aya Coiffure à Meudon", caption: 'Meudon · Hauts-de-Seine' },
    { src: gallery1Img, alt: 'Balayage lumineux et ondulations', caption: 'Balayages & éclaircissements' },
    { src: aboutImg, alt: 'Coiffage souple à la main', caption: 'Coupes sur mesure' },
    { src: gallery2Img, alt: 'Carré naturel et mouvement', caption: 'Finitions soignées' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Appelez le salon au 01 45 34 00 81 ou envoyez votre demande via le formulaire de cette page.',
    },
    {
      q: 'Quelles techniques couleur propose le salon ?',
      a: 'Le salon est notamment reconnu à Meudon pour ses balayages, éclaircissements et coupes personnalisées.',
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
    title: "Lyn'aya Coiffure — Salon de coiffure à Meudon (Démo)",
    description:
      "Lyn'aya Coiffure à Meudon : coupes personnalisées, balayages et éclaircissements sur mesure.",
    city: 'Meudon',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Lyn'aya Coiffure",
    siret: '88010609100023',
    publisherName: 'Julie Benhari',
    address: '72 Avenue Jean Jaurès, 92190 Meudon',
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
    eyebrow: 'Meudon · 92190',
    title: "Lyn'aya Coiffure",
    subtitle: 'Coupes et techniques de balayage et d’éclaircissement pour révéler votre lumière.',
    image: heroImg,
    imageAlt: "Salon Lyn'aya Coiffure à Meudon",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'L’expertise du balayage et de la coupe à Meudon',
    paragraphs: [
      "Apprécié par une clientèle fidèle à Meudon, Lyn'aya Coiffure associe écoute attentive et technicité sur les coupes et éclaircissements.",
    ],
    image: aboutImg,
    imageAlt: "Travail de coiffage et texture chez Lyn'aya Coiffure",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
