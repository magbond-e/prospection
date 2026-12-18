import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_exemple/images/hero.webp';
import aboutImg from '../_exemple/images/about.webp';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Tiff 'n Co",
    tagline: 'Salon de coiffure avenue Mozart au cœur du 16e arrondissement de Paris.',
    description:
      "Installé au 117 Avenue Mozart dans le 16e arrondissement, Tiff 'n Co propose des prestations de coiffure soignées et adaptées à votre style au quotidien.",
    logoText: "Tiff 'n Co",
  },

  contact: {
    phone: '',
    whatsapp: '',
    email: 'sarlaulem@yahoo.fr',
    address: {
      street: '117 Avenue Mozart',
      postalCode: '75016',
      city: 'Paris',
    },
    mapsQuery: "Tiff 'n Co, 117 Avenue Mozart, 75016 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Coiffage',
      items: [
        {
          name: 'Coupe & coiffage',
          description: 'Coupe personnalisée selon votre implantation et votre rythme.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & mise en beauté',
          description: 'Brushing souple ou structuré pour un tombé naturel.',
          price: 'Sur demande',
        },
        {
          name: 'Coloration & soin capillaire',
          description: 'Diagnostic et travail couleur adapté à la fibre.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [
    { name: 'Boris Aupetit', role: 'Co-direction' },
    { name: 'Jean-Philippe Lemiale', role: 'Co-direction' },
  ],

  gallery: [
    { src: heroImg, alt: "Ambiance lumineuse pour Tiff 'n Co Paris 16e", caption: '117 Avenue Mozart · Paris 16e' },
    { src: aboutImg, alt: 'Travail de coupe et mouvement naturel', caption: 'Coupes & coiffage' },
    { src: gallery1Img, alt: 'Éclat et reflets sur mesure', caption: 'Techniques couleur' },
    { src: gallery2Img, alt: 'Carré souple et finitions naturelles', caption: 'Savoir-faire coiffure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment contacter le salon ?',
      a: 'Utilisez le formulaire de demande de rendez-vous sur cette page pour écrire directement par e-mail au salon.',
    },
    {
      q: "Où se situe Tiff 'n Co ?",
      a: 'Le salon est situé au 117 Avenue Mozart, 75016 Paris.',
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
    title: "Tiff 'n Co — Salon de coiffure à Paris 16e (Démo)",
    description: "Tiff 'n Co au 117 Avenue Mozart, Paris 16e : coiffure, coupes et soins sur mesure.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Tiff 'n Co (AULEM)",
    siret: '51109705700026',
    publisherName: 'Boris Aupetit / Jean-Philippe Lemiale',
    address: '117 Avenue Mozart, 75016 Paris',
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
    eyebrow: 'Paris 16e · Avenue Mozart',
    title: "Tiff 'n Co",
    subtitle: 'Votre adresse coiffure avenue Mozart dans le 16e arrondissement.',
    image: heroImg,
    imageAlt: "Salon de coiffure Tiff 'n Co avenue Mozart à Paris 16e",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'L’attention du détail avenue Mozart',
    paragraphs: [
      "Implanté au 117 Avenue Mozart dans le 16e arrondissement de Paris, Tiff 'n Co accueille sa clientèle dans une atmosphère élégante et conviviale.",
    ],
    image: aboutImg,
    imageAlt: "Coiffage sur mesure chez Tiff 'n Co",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
