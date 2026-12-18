import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Alyn Beauté',
    tagline: 'Coiffure et soins capillaires profonds rue du Président Wilson au Pecq.',
    description:
      'Situé au 34 Rue du Président Wilson au Pecq, Alyn Beauté associe salon de coiffure et rituels capillaires ciblés, notamment le botox capillaire.',
    logoText: 'Alyn Beauté',
  },

  contact: {
    phone: '01 39 76 61 25',
    whatsapp: '',
    email: 'alyn.beaute@gmail.com',
    address: {
      street: '34 Rue du Président Wilson',
      postalCode: '78230',
      city: 'Le Pecq',
    },
    mapsQuery: 'Alyn Beauté, 34 Rue du Président Wilson, 78230 Le Pecq, France',
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Soins Capillaires',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe personnalisée et mise en forme adaptée à votre cheveu.',
          price: 'Sur demande',
        },
        {
          name: 'Botox capillaire',
          description: 'Soin profond pour hydrater, gainer et redonner de la souplesse.',
          price: 'Sur demande',
        },
        {
          name: 'Soin capillaire réparateur',
          description: 'Protocole nourrissant selon l’état de la fibre.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Ghiles Abdelli', role: 'Direction' }],

  gallery: [
    { src: heroImg, alt: 'Ambiance salon et soins capillaires Alyn Beauté au Pecq', caption: '34 Rue du Président Wilson · Le Pecq' },
    { src: aboutImg, alt: 'Espace soin et détente', caption: 'Rituels capillaires' },
    { src: gallery1Img, alt: 'Brillance et souplesse du cheveu', caption: 'Botox capillaire' },
    { src: gallery2Img, alt: 'Coupe naturelle soignée', caption: 'Coiffure sur mesure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Contactez le salon au 01 39 76 61 25 ou envoyez votre demande via le formulaire de cette page.',
    },
    {
      q: 'Où se situe Alyn Beauté ?',
      a: 'Au 34 Rue du Président Wilson à Le Pecq (78230).',
    },
  ],

  theme: {
    preset: 'sauge',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Alyn Beauté — Coiffure & Soins capillaires au Pecq (Démo)',
    description:
      'Alyn Beauté au 34 Rue du Président Wilson au Pecq : coiffure, soins capillaires et botox capillaire.',
    city: 'Le Pecq',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Alyn Beauté',
    siret: '91264840900015',
    publisherName: 'Ghiles Abdelli',
    address: '34 Rue du Président Wilson, 78230 Le Pecq',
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
    eyebrow: 'Le Pecq · 78230',
    title: 'Alyn Beauté',
    subtitle: 'Coiffure, soins capillaires et botox capillaire au Pecq.',
    image: heroImg,
    imageAlt: 'Salon Alyn Beauté au Pecq',
  },

  about: {
    eyebrow: 'Le salon & institut',
    heading: 'Prendre soin de la fibre en douceur',
    paragraphs: [
      'Au 34 Rue du Président Wilson au Pecq, Alyn Beauté met le soin capillaire au cœur de chaque prestation.',
    ],
    image: aboutImg,
    imageAlt: 'Espace soins capillaires Alyn Beauté',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
