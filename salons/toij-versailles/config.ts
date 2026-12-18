import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Toi.J',
    tagline: 'Institut de beauté au cœur du quartier Saint-Louis à Versailles.',
    description:
      'Installé au 16 Rue Royale dans le quartier Saint-Louis à Versailles, Toi.J vous accueille dans un cadre apaisant dédié aux soins esthétiques et au bien-être.',
    logoText: 'Toi.J',
  },

  contact: {
    phone: '09 70 35 25 60',
    whatsapp: '',
    email: 'juliethoi1006@gmail.com',
    address: {
      street: '16 Rue Royale',
      postalCode: '78000',
      city: 'Versailles',
    },
    mapsQuery: 'Toi.J, 16 Rue Royale, 78000 Versailles, France',
  },

  hours: [],

  services: [
    {
      category: 'Soins de Beauté',
      items: [
        {
          name: 'Soins du visage',
          description: 'Protocoles adaptés à l’éclat et au confort de votre peau.',
          price: 'Sur demande',
        },
        {
          name: 'Beauté des mains & des pieds',
          description: 'Soins soignés et mise en beauté des ongles.',
          price: 'Sur demande',
        },
        {
          name: 'Soins esthétiques',
          description: 'Prestations sur mesure dans le calme du quartier Saint-Louis.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Julie Devin', role: 'Direction & esthétique' }],

  gallery: [
    { src: heroImg, alt: 'Accueil apaisant pour Toi.J à Versailles', caption: '16 Rue Royale · Versailles' },
    { src: aboutImg, alt: 'Cabine de soins esthétiques Toi.J', caption: 'Quartier Saint-Louis' },
    { src: gallery1Img, alt: 'Soins des mains et détails beauté', caption: 'Soins sur mesure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment réserver un soin chez Toi.J ?',
      a: 'Appelez l’institut au 09 70 35 25 60 ou envoyez votre demande de rendez-vous directement depuis cette page.',
    },
    {
      q: 'Où se trouve l’institut à Versailles ?',
      a: 'Au 16 Rue Royale, dans le quartier Saint-Louis (78000 Versailles).',
    },
  ],

  theme: {
    preset: 'rose-poudre',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Toi.J — Institut de beauté à Versailles Saint-Louis (Démo)',
    description:
      'Institut Toi.J au 16 Rue Royale à Versailles (quartier Saint-Louis) : soins de beauté sur mesure.',
    city: 'Versailles',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Toi.J',
    siret: '89826037700012',
    publisherName: 'Julie Devin (Thoi Dinh Thi)',
    address: '16 Rue Royale, 78000 Versailles',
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
    eyebrow: 'Versailles · Quartier Saint-Louis',
    title: 'Toi.J',
    subtitle: 'Une parenthèse de soins de beauté au 16 Rue Royale à Versailles.',
    image: heroImg,
    imageAlt: 'Institut Toi.J à Versailles',
  },

  about: {
    eyebrow: 'L’institut',
    heading: 'Prendre soin de soi au cœur de Saint-Louis',
    paragraphs: [
      'Situé au 16 Rue Royale à Versailles, l’institut Toi.J vous reçoit pour des soins esthétiques personnalisés dans une ambiance douce et attentive.',
    ],
    image: aboutImg,
    imageAlt: 'Cabine de soins Toi.J à Versailles',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
