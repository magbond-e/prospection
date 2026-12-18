import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Princess Beauty',
    tagline: 'Head Spa japonais, extensions de cils et onglerie rue de l’Arbalète à Paris 5e.',
    description:
      'Au cœur du 5e arrondissement rue de l’Arbalète, Princess Beauty vous invite à découvrir ses rituels Head Spa japonais, la mise en valeur du regard par extensions de cils et l’onglerie.',
    logoText: 'Princess Beauty',
  },

  contact: {
    phone: '09 56 18 71 02',
    whatsapp: '',
    email: 'pro.princessbeauty@gmail.com',
    address: {
      street: "39 Rue de l'Arbalète",
      postalCode: '75005',
      city: 'Paris',
    },
    mapsQuery: "Princess Beauty, 39 Rue de l'Arbalète, 75005 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Head Spa & Regard',
      items: [
        {
          name: 'Head Spa japonais',
          description: 'Rituel détente du cuir chevelu, vapeur et massage profond.',
          price: 'Sur demande',
        },
        {
          name: 'Extensions de cils',
          description: 'Pose cil à cil ou volume adaptée à la courbe de votre regard.',
          price: 'Sur demande',
        },
      ],
    },
    {
      category: 'Onglerie',
      items: [
        {
          name: 'Manucure & beauté des ongles',
          description: 'Préparation minutieuse, soin et pose soignée.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [{ name: 'Emma Chatelard', role: 'Direction & soins' }],

  gallery: [
    { src: heroImg, alt: 'Espace calme et élégant pour Princess Beauty Paris 5e', caption: "39 Rue de l'Arbalète · Paris 5e" },
    { src: aboutImg, alt: 'Espace Head Spa japonais et soins détente', caption: 'Head Spa japonais' },
    { src: gallery1Img, alt: 'Onglerie et nuances douces', caption: 'Onglerie & beauté' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Quelles prestations propose Princess Beauty ?',
      a: 'Princess Beauty est spécialisé en Head Spa japonais, extensions de cils et onglerie à Paris 5e.',
    },
    {
      q: 'Comment contacter l’institut ?',
      a: 'Appelez le 09 56 18 71 02 ou envoyez votre demande directement via le formulaire sur cette page.',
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
    title: 'Princess Beauty — Head Spa japonais, Cils & Onglerie à Paris 5e (Démo)',
    description:
      "Princess Beauty au 39 Rue de l'Arbalète, Paris 5e : Head Spa japonais, extensions de cils et onglerie.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Princess Beauty',
    siret: '98896854100017',
    publisherName: 'Emma Chatelard',
    address: "39 Rue de l'Arbalète, 75005 Paris",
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
    eyebrow: 'Paris 5e · Mouffetard / Censier',
    title: 'Princess Beauty',
    subtitle: 'Head Spa japonais, extensions de cils et onglerie dans un cocon du 5e arrondissement.',
    image: heroImg,
    imageAlt: 'Institut Princess Beauty à Paris 5e',
  },

  about: {
    eyebrow: 'L’institut',
    heading: 'Rituels Head Spa, regard et onglerie sur mesure',
    paragraphs: [
      "Rue de l'Arbalète à Paris 5e, Princess Beauty réunit la relaxation du Head Spa japonais, la précision des extensions de cils et le soin des ongles.",
    ],
    image: aboutImg,
    imageAlt: 'Cabine Head Spa japonais chez Princess Beauty',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
