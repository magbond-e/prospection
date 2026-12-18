import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Epil House',
    tagline: 'Institut d’épilation et de soins esthétiques à Ivry-sur-Seine.',
    description:
      'Situé rue Westermeyer à Ivry-sur-Seine, Epil House vous accueille pour vos séances d’épilation et vos soins de beauté dans un cadre calme.',
    logoText: 'Epil House',
  },

  contact: {
    phone: '',
    whatsapp: '',
    email: 'contact@epilhouse.fr',
    address: {
      street: '33 Rue Westermeyer',
      postalCode: '94200',
      city: 'Ivry-sur-Seine',
    },
    mapsQuery: 'Epil House, 33 Rue Westermeyer, 94200 Ivry-sur-Seine, France',
  },

  hours: [],

  services: [
    {
      category: 'Épilation & Soins',
      items: [
        {
          name: 'Épilations ciblées',
          description: 'Prestations d’épilation adaptées à chaque zone.',
          price: 'Sur demande',
        },
        {
          name: 'Soins esthétiques',
          description: 'Soins de beauté et moments de détente en cabine.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [],

  gallery: [
    { src: heroImg, alt: 'Espace d’accueil lumineux pour Epil House à Ivry-sur-Seine', caption: '33 Rue Westermeyer · Ivry-sur-Seine' },
    { src: aboutImg, alt: 'Cabine de soins Epil House', caption: 'Épilation & soins' },
    { src: gallery1Img, alt: 'Détail des soins beauté', caption: 'Douceur & précision' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment demander un rendez-vous ?',
      a: 'Complétez le formulaire sur cette page pour envoyer votre demande par e-mail à l’institut.',
    },
    {
      q: 'Où est situé Epil House ?',
      a: 'Au 33 Rue Westermeyer, 94200 Ivry-sur-Seine.',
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
    title: 'Epil House — Institut d’épilation et soins à Ivry-sur-Seine (Démo)',
    description:
      'Epil House au 33 Rue Westermeyer à Ivry-sur-Seine : épilations et soins de beauté.',
    city: 'Ivry-sur-Seine',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Epil House',
    address: '33 Rue Westermeyer, 94200 Ivry-sur-Seine',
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
    eyebrow: 'Ivry-sur-Seine · 94200',
    title: 'Epil House',
    subtitle: 'Épilation et soins esthétiques rue Westermeyer à Ivry-sur-Seine.',
    image: heroImg,
    imageAlt: 'Institut Epil House à Ivry-sur-Seine',
  },

  about: {
    eyebrow: 'L’institut',
    heading: 'Un espace dédié à vos soins à Ivry-sur-Seine',
    paragraphs: [
      'Installé au 33 Rue Westermeyer, Epil House vous propose des séances d’épilation et des soins esthétiques dans une atmosphère soignée.',
    ],
    image: aboutImg,
    imageAlt: 'Cabine de soins chez Epil House',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
