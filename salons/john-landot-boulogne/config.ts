import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'John Landot',
    tagline: 'Salon intimiste, calme et professionnel pour coupes hommes et femmes à Boulogne-Billancourt.',
    description:
      'Rue du Château à Boulogne-Billancourt, John Landot cultive une approche intimiste, sereine et professionnelle de la coiffure homme et femme.',
    logoText: 'John Landot',
  },

  contact: {
    phone: '01 48 25 94 68',
    whatsapp: '',
    email: 'john.landot@orange.fr',
    address: {
      street: '76 Rue du Château',
      postalCode: '92100',
      city: 'Boulogne-Billancourt',
    },
    mapsQuery: 'John Landot, 76 Rue du Château, 92100 Boulogne-Billancourt, France',
  },

  hours: [],

  services: [
    {
      category: 'Coupes & Coiffage',
      items: [
        {
          name: 'Coupe Femme & coiffage',
          description: 'Conseil personnalisé dans une atmosphère calme et attentive.',
          price: 'Sur demande',
        },
        {
          name: 'Coupe Homme',
          description: 'Coupe ciseaux ou tondeuse aux finitions précises.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & soin',
          description: 'Mise en forme naturelle et entretien de la fibre.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'John Landot', role: 'Direction & coiffure' }],

  gallery: [
    { src: heroImg, alt: 'Intérieur calme et lumineux pour John Landot à Boulogne', caption: '76 Rue du Château · Boulogne' },
    { src: aboutImg, alt: 'Travail de coupe précis à la main', caption: 'Coupes femmes & hommes' },
    { src: gallery1Img, alt: 'Brushing souple et naturel', caption: 'Coiffage sur mesure' },
    { src: gallery2Img, alt: 'Coupe structurée et mouvement fluide', caption: 'Savoir-faire artisanal' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment réserver un créneau ?',
      a: 'Contactez le salon directement au 01 48 25 94 68 ou envoyez votre demande de rendez-vous via cette page.',
    },
    {
      q: 'Le salon propose-t-il des coupes hommes et femmes ?',
      a: 'Oui, John Landot accueille femmes et hommes dans un cadre intimiste rue du Château à Boulogne-Billancourt.',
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
    title: 'John Landot — Salon de coiffure à Boulogne-Billancourt (Démo)',
    description:
      'Salon John Landot au 76 Rue du Château, Boulogne-Billancourt : coupes hommes et femmes dans une atmosphère calme et professionnelle.',
    city: 'Boulogne-Billancourt',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'John Landot',
    siret: '42261648200010',
    publisherName: 'John Landot',
    address: '76 Rue du Château, 92100 Boulogne-Billancourt',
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
    eyebrow: 'Boulogne-Billancourt · Rue du Château',
    title: 'John Landot',
    subtitle: 'Un salon intimiste, calme et professionnel pour coupes hommes et femmes.',
    image: heroImg,
    imageAlt: 'Salon de coiffure John Landot à Boulogne-Billancourt',
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Prendre le temps d’une coupe juste',
    paragraphs: [
      'Au 76 Rue du Château à Boulogne-Billancourt, John Landot propose des rendez-vous dans un cadre apaisant, loin de l’agitation.',
      'Chaque coupe homme ou femme s’appuie sur l’écoute, le respect de votre texture naturelle et des finitions durables.',
    ],
    image: aboutImg,
    imageAlt: 'Coiffage et coupe précise chez John Landot',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
