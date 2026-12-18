import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Inven'tif Coiffure",
    tagline: 'Salon de coiffure dans le 12e arrondissement de Paris.',
    description:
      "Situé dans le 12e arrondissement de Paris, Inven'tif Coiffure vous accueille pour vos coupes, brushings, colorations et soins capillaires.",
    logoText: "Inven'tif Coiffure",
  },

  contact: {
    phone: '01 45 83 01 27',
    whatsapp: '',
    email: 'inventifcoiffureparis@gmail.com',
    address: {
      street: '46 Rue de la Voûte / 21 Bd de Reuilly',
      postalCode: '75012',
      city: 'Paris',
    },
    mapsQuery: "Inven'tif Coiffure, 46 Rue de la Voûte, 75012 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Coiffage',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe adaptée à votre style et votre nature de cheveu.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & mise en forme',
          description: 'Coiffage naturel, souple ou structuré.',
          price: 'Sur demande',
        },
        {
          name: 'Couleur & soin',
          description: 'Coloration et entretien de la brillance capillaire.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Kamal Nait Said', role: 'Direction & coiffure' }],

  gallery: [
    { src: heroImg, alt: "Ambiance salon pour Inven'tif Coiffure Paris 12e", caption: 'Paris 12e' },
    { src: aboutImg, alt: 'Coupe et travail de texture', caption: 'Coupes sur mesure' },
    { src: gallery1Img, alt: 'Brushing et brillance', caption: 'Coiffage & couleur' },
    { src: gallery2Img, alt: 'Carré souple naturel', caption: 'Savoir-faire coiffure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment contacter le salon ?',
      a: 'Appelez le 01 45 83 01 27 ou utilisez le formulaire de demande de rendez-vous sur cette page.',
    },
    {
      q: 'Où se trouve le salon à Paris 12e ?',
      a: 'Secteur Rue de la Voûte / Boulevard de Reuilly dans le 12e arrondissement de Paris.',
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
    title: "Inven'tif Coiffure — Salon de coiffure à Paris 12e (Démo)",
    description: "Inven'tif Coiffure à Paris 12e : coupes, coiffages, colorations et soins.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Inven'tif Coiffure",
    siret: '84116940200028',
    publisherName: 'Kamal Nait Said',
    address: '46 Rue de la Voûte, 75012 Paris',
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
    eyebrow: 'Paris 12e · Reuilly / Nation',
    title: "Inven'tif Coiffure",
    subtitle: 'Coupes, coiffages et soins capillaires dans le 12e arrondissement.',
    image: heroImg,
    imageAlt: "Salon Inven'tif Coiffure à Paris 12e",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Votre salon de coiffure dans le 12e',
    paragraphs: [
      "Ancré dans le 12e arrondissement de Paris, Inven'tif Coiffure vous reçoit sur rendez-vous pour prendre soin de votre coupe et de votre couleur.",
    ],
    image: aboutImg,
    imageAlt: "Coiffage au salon Inven'tif Coiffure",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
