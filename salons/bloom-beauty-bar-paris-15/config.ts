import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Bloom Beauty Bar',
    tagline: 'Manucure, pédicure et beauté des sourcils dans une ambiance green et lumineuse à Paris 15e.',
    description:
      'Boulevard de Grenelle dans le 15e arrondissement, Bloom Beauty Bar vous accueille dans une atmosphère végétale et lumineuse dédiée à la manucure, à la pédicure et aux sourcils.',
    logoText: 'Bloom Beauty Bar',
  },

  contact: {
    phone: '07 67 70 48 28',
    whatsapp: '33767704828',
    email: 'bloomparis.beautybar@gmail.com',
    address: {
      street: '150 Boulevard de Grenelle',
      postalCode: '75015',
      city: 'Paris',
    },
    mapsQuery: 'Bloom Beauty Bar, 150 Boulevard de Grenelle, 75015 Paris, France',
  },

  hours: [
    { day: 'Lundi', open: '10:00', close: '20:00' },
    { day: 'Mardi', open: '10:00', close: '20:00' },
    { day: 'Mercredi', open: '10:00', close: '20:00' },
    { day: 'Jeudi', open: '10:00', close: '20:00' },
    { day: 'Vendredi', open: '10:00', close: '20:00' },
    { day: 'Samedi', open: '09:00', close: '20:00' },
    { day: 'Dimanche', open: '', close: '', closed: true },
  ],

  services: [
    {
      category: 'Onglerie & Regard',
      items: [
        {
          name: 'Manucure & soin des mains',
          description: 'Mise en forme, soin des cuticules et pose soignée.',
          price: 'Sur demande',
        },
        {
          name: 'Pédicure & beauté des pieds',
          description: 'Soin complet pour des pieds doux et nets.',
          price: 'Sur demande',
        },
        {
          name: 'Beauté des sourcils',
          description: 'Restructuration et mise en valeur naturelle de la ligne.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Marion Sterlin', role: 'Direction & beauté' }],

  gallery: [
    { src: heroImg, alt: 'Espace lumineux pour Bloom Beauty Bar Paris 15e', caption: '150 Bd de Grenelle · Paris 15e' },
    { src: gallery1Img, alt: 'Vernis doux et soin manucure', caption: 'Manucure & pédicure' },
    { src: aboutImg, alt: 'Atmosphère apaisante et végétale', caption: 'Ambiance green & lumineuse' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quels sont les horaires de Bloom Beauty Bar ?',
      a: 'L’institut est ouvert du lundi au vendredi de 10h à 20h et le samedi de 9h à 20h (fermé le dimanche).',
    },
    {
      q: 'Comment prendre rendez-vous ?',
      a: 'Choisissez un créneau sur cette page pour envoyer votre demande par WhatsApp, ou appelez le 07 67 70 48 28.',
    },
  ],

  theme: {
    preset: 'sauge',
  },

  booking: {
    mode: 'whatsapp',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Bloom Beauty Bar — Onglerie & Sourcils à Paris 15e (Démo)',
    description:
      'Bloom Beauty Bar au 150 Boulevard de Grenelle, Paris 15e : manucure, pédicure et beauté des sourcils.',
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Bloom (Bloom Beauty Bar)',
    siret: '85013796900026',
    publisherName: 'Marion Sterlin',
    address: '150 Boulevard de Grenelle, 75015 Paris',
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
    eyebrow: 'Paris 15e · Grenelle / La Motte-Picquet',
    title: 'Bloom Beauty Bar',
    subtitle: 'Manucure, pédicure et beauté des sourcils dans une atmosphère green et lumineuse.',
    image: heroImg,
    imageAlt: 'Bloom Beauty Bar boulevard de Grenelle à Paris 15e',
  },

  about: {
    eyebrow: 'Le beauty bar',
    heading: 'Un lieu lumineux dédié aux ongles et au regard',
    paragraphs: [
      'Au 150 Boulevard de Grenelle dans le 15e arrondissement, Bloom Beauty Bar cultive une ambiance green, calme et lumineuse autour de la manucure, de la pédicure et du soin des sourcils.',
    ],
    image: aboutImg,
    imageAlt: 'Ambiance apaisante chez Bloom Beauty Bar',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
