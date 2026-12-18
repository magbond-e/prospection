import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Cosy Girls',
    tagline: 'Spécialiste ombré hair, balayages et lissages brésiliens rue Jean-Pierre Timbaud à Paris 11e.',
    description:
      'Dans un cadre féminin rose et blanc au 106 Rue Jean-Pierre Timbaud, Cosy Girls est spécialisé dans l’ombré hair, les balayages lumineux et le lissage brésilien.',
    logoText: 'Cosy Girls',
  },

  contact: {
    phone: '01 48 07 51 25',
    whatsapp: '',
    email: 'halaouikhadija@gmail.com',
    address: {
      street: '106 Rue Jean-Pierre Timbaud',
      postalCode: '75011',
      city: 'Paris',
    },
    mapsQuery: 'Cosy Girls, 106 Rue Jean-Pierre Timbaud, 75011 Paris, France',
  },

  hours: [],

  services: [
    {
      category: 'Couleur & Lissage',
      items: [
        {
          name: 'Ombré hair & balayage',
          description: 'Dégradés fondus et éclaircissements lumineux adaptés à votre base.',
          price: 'Sur demande',
        },
        {
          name: 'Lissage brésilien',
          description: 'Soin disciplinant pour des longueurs souples, douces et brillantes.',
          price: 'Sur demande',
        },
        {
          name: 'Coupe & brushing',
          description: 'Mise en forme et coiffage soigné.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Khadija Halaoui', role: 'Direction & coiffure' }],

  gallery: [
    { src: gallery1Img, alt: 'Balayage lumineux et ondulations souples chez Cosy Girls', caption: 'Ombré hair & balayages' },
    { src: heroImg, alt: 'Espace coiffure lumineux Paris 11e', caption: '106 Rue J.-P. Timbaud · Paris 11e' },
    { src: aboutImg, alt: 'Soin des longueurs et mouvement naturel', caption: 'Lissages brésiliens' },
    { src: gallery2Img, alt: 'Coupe et brillance naturelle', caption: 'Finitions soignées' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quelles sont les spécialités de Cosy Girls ?',
      a: 'Le salon est spécialisé dans l’ombré hair, les balayages et les lissages brésiliens à Paris 11e.',
    },
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Appelez le 01 48 07 51 25 ou envoyez votre demande directement depuis le formulaire de cette page.',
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
    title: 'Cosy Girls — Ombré hair, Balayage & Lissage brésilien à Paris 11e (Démo)',
    description:
      'Cosy Girls au 106 Rue Jean-Pierre Timbaud à Paris 11e : spécialiste ombré hair, balayages et lissages brésiliens.',
    city: 'Paris',
    ogImage: gallery1Img,
    noindex: true,
  },

  legal: {
    companyName: 'Cosy Girls',
    publisherName: 'Khadija Halaoui',
    address: '106 Rue Jean-Pierre Timbaud, 75011 Paris',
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
    eyebrow: 'Paris 11e · Rue Jean-Pierre Timbaud',
    title: 'Cosy Girls',
    subtitle: 'Ombré hair, balayages lumineux et lissages brésiliens au cœur du 11e.',
    image: heroImg,
    imageAlt: 'Salon Cosy Girls à Paris 11e',
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Luminosité et douceur rue Jean-Pierre Timbaud',
    paragraphs: [
      'Dans un décor rose et blanc accueillant au 106 Rue Jean-Pierre Timbaud, Cosy Girls accompagne vos envies de balayage, d’ombré hair et de lissage brésilien.',
    ],
    image: aboutImg,
    imageAlt: 'Coiffage et travail couleur chez Cosy Girls',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
