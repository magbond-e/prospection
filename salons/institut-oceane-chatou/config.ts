import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Institut Océane',
    tagline: 'Institut de beauté et parfumerie à Chatou : soins visage, corps, massages et épilations.',
    description:
      'Installé avenue du Maréchal Foch à Chatou, l’Institut Océane propose soins du visage, soins du corps, massages bien-être et épilations.',
    logoText: 'Institut Océane',
  },

  contact: {
    phone: '01 30 09 06 52',
    whatsapp: '',
    email: 'contact@institut-oceane.fr',
    address: {
      street: '37 bis Avenue du Maréchal Foch',
      postalCode: '78400',
      city: 'Chatou',
    },
    mapsQuery: 'Institut Océane, 37 bis Avenue du Maréchal Foch, 78400 Chatou, France',
  },

  hours: [],

  services: [
    {
      category: 'Soins Visage & Corps',
      items: [
        {
          name: 'Soin du visage',
          description: 'Soin adapté à votre type de peau et à ses besoins du moment.',
          price: 'Sur demande',
        },
        {
          name: 'Soin du corps & massage',
          description: 'Modelage relaxant et rituel bien-être en cabine.',
          price: 'Sur demande',
        },
        {
          name: 'Épilations',
          description: 'Épilation douce pour le visage et le corps.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Océane Coudert', role: 'Esthéticienne & direction' }],

  gallery: [
    { src: heroImg, alt: 'Espace d’accueil pour Institut Océane à Chatou', caption: '37 bis Av. du Maréchal Foch · Chatou' },
    { src: aboutImg, alt: 'Cabine de soins visage et massages', caption: 'Soins visage & corps' },
    { src: gallery1Img, alt: 'Rituels esthétiques et détente', caption: 'Beauté & parfumerie' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quelles prestations propose l’Institut Océane ?',
      a: 'Soins du visage, soins du corps, massages bien-être et épilations à Chatou.',
    },
    {
      q: 'Comment contacter l’institut ?',
      a: 'Par téléphone au 01 30 09 06 52 ou via le formulaire de demande de rendez-vous sur cette page.',
    },
  ],

  theme: {
    preset: 'bleu-nuit',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Institut Océane — Soins visage, corps & massages à Chatou (Démo)',
    description:
      'Institut Océane au 37 bis Avenue du Maréchal Foch à Chatou : soins du visage, corps, massages et épilations.',
    city: 'Chatou',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Institut Océane',
    siret: '82265679900019',
    publisherName: 'Océane Coudert',
    address: '37 bis Avenue du Maréchal Foch, 78400 Chatou',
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
    eyebrow: 'Chatou · 78400',
    title: 'Institut Océane',
    subtitle: 'Soins du visage, soins du corps, massages et épilations avenue du Maréchal Foch.',
    image: heroImg,
    imageAlt: 'Institut Océane à Chatou',
  },

  about: {
    eyebrow: 'L’institut',
    heading: 'Un moment hors du temps à Chatou',
    paragraphs: [
      'Au 37 bis Avenue du Maréchal Foch à Chatou, l’Institut Océane allie soins esthétiques du visage et du corps, massages relaxants et conseils beauté.',
    ],
    image: aboutImg,
    imageAlt: 'Cabine bien-être à l’Institut Océane',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
