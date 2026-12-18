import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Atmosphère',
    tagline: 'Institut de beauté et manucure place de Verdun à Viroflay.',
    description:
      'Situé place de Verdun à Viroflay, l’institut Atmosphère vous accueille pour vos soins esthétiques et prestations de manucure dans un environnement calme.',
    logoText: 'Atmosphère',
  },

  contact: {
    phone: '01 30 24 63 79',
    whatsapp: '',
    email: 'atmosphere.v@gmail.com',
    address: {
      street: '16 Place de Verdun',
      postalCode: '78220',
      city: 'Viroflay',
    },
    mapsQuery: 'Atmosphère, 16 Place de Verdun, 78220 Viroflay, France',
  },

  hours: [],

  services: [
    {
      category: 'Esthétique & Onglerie',
      items: [
        {
          name: 'Manucure & beauté des mains',
          description: 'Préparation soignée de l’ongle et mise en beauté.',
          price: 'Sur demande',
        },
        {
          name: 'Beauté des pieds',
          description: 'Soin complet et détente.',
          price: 'Sur demande',
        },
        {
          name: 'Soins de beauté',
          description: 'Prestations esthétiques adaptées à vos besoins.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Van Thai Lauv', role: 'Direction & soins' }],

  gallery: [
    { src: heroImg, alt: 'Intérieur apaisant pour Atmosphère à Viroflay', caption: '16 Place de Verdun · Viroflay' },
    { src: gallery1Img, alt: 'Soins de manucure et onglerie', caption: 'Manucure & onglerie' },
    { src: aboutImg, alt: 'Espace de soin calme', caption: 'Soins de beauté' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous à l’institut ?',
      a: 'Appelez le 01 30 24 63 79 ou envoyez une demande directement via le formulaire sur cette page.',
    },
    {
      q: 'Où se situe Atmosphère à Viroflay ?',
      a: 'Au 16 Place de Verdun, 78220 Viroflay.',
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
    title: 'Atmosphère — Institut de beauté & manucure à Viroflay (Démo)',
    description:
      'Institut Atmosphère au 16 Place de Verdun à Viroflay : soins de beauté et manucure.',
    city: 'Viroflay',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Atmosphère',
    siret: '44837206000021',
    publisherName: 'Van Thai Lauv',
    address: '16 Place de Verdun, 78220 Viroflay',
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
    eyebrow: 'Viroflay · Place de Verdun',
    title: 'Atmosphère',
    subtitle: 'Institut de beauté et manucure place de Verdun à Viroflay.',
    image: heroImg,
    imageAlt: 'Institut Atmosphère à Viroflay',
  },

  about: {
    eyebrow: 'L’institut',
    heading: 'Beauté des mains et soins esthétiques à Viroflay',
    paragraphs: [
      'Place de Verdun à Viroflay, l’institut Atmosphère vous reçoit pour prendre soin de vos mains et profiter d’un moment esthétique sur mesure.',
    ],
    image: aboutImg,
    imageAlt: 'Cabine de soins Atmosphère à Viroflay',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
