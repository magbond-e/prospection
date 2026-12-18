import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Fad's Maison de Coiffure",
    tagline: 'Maison de coiffure rue Blomet au cœur du 15e arrondissement de Paris.',
    description:
      "Située au 164 Rue Blomet dans le 15e arrondissement, Fad's Maison de Coiffure vous accueille pour des prestations de coiffure attentives et adaptées à votre style.",
    logoText: "Fad's Coiffure",
  },

  contact: {
    phone: '09 72 83 61 14',
    whatsapp: '',
    email: 'fadichahwan007@gmail.com',
    address: {
      street: '164 Rue Blomet',
      postalCode: '75015',
      city: 'Paris',
    },
    mapsQuery: "Fad's Maison de Coiffure, 164 Rue Blomet, 75015 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Coiffage',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe personnalisée avec conseils d’entretien.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & mise en forme',
          description: 'Brushing naturel et structuré.',
          price: 'Sur demande',
        },
        {
          name: 'Couleur & soin',
          description: 'Travail couleur et soin protecteur de la fibre.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Fadi Chahwan', role: 'Coiffeur & direction' }],

  gallery: [
    { src: heroImg, alt: "Ambiance salon pour Fad's Maison de Coiffure Paris 15e", caption: '164 Rue Blomet · Paris 15e' },
    { src: aboutImg, alt: 'Coupe et coiffage sur mesure', caption: 'Coupes & coiffage' },
    { src: gallery1Img, alt: 'Brillance et mouvement naturel', caption: 'Couleur & lumière' },
    { src: gallery2Img, alt: 'Carré souple et naturel', caption: 'Finitions soignées' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment contacter la maison de coiffure ?',
      a: 'Appelez le 09 72 83 61 14 ou envoyez votre demande directement via le formulaire sur cette page.',
    },
    {
      q: 'Où est situé le salon dans le 15e ?',
      a: 'Au 164 Rue Blomet, 75015 Paris.',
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
    title: "Fad's Maison de Coiffure — Salon de coiffure à Paris 15e (Démo)",
    description:
      "Fad's Maison de Coiffure au 164 Rue Blomet à Paris 15e : coupes, coiffages et soins sur mesure.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Fad's Maison de Coiffure",
    siret: '84358710600017',
    publisherName: 'Fadi Chahwan',
    address: '164 Rue Blomet, 75015 Paris',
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
    eyebrow: 'Paris 15e · Rue Blomet',
    title: "Fad's Maison de Coiffure",
    subtitle: 'Une adresse coiffure attentive rue Blomet dans le 15e arrondissement.',
    image: heroImg,
    imageAlt: "Fad's Maison de Coiffure rue Blomet à Paris 15e",
  },

  about: {
    eyebrow: 'La maison',
    heading: 'Votre rendez-vous coiffure rue Blomet',
    paragraphs: [
      "Installée au 164 Rue Blomet à Paris 15e, Fad's Maison de Coiffure vous reçoit dans une atmosphère chaleureuse et soignée.",
    ],
    image: aboutImg,
    imageAlt: "Coiffage chez Fad's Maison de Coiffure",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
