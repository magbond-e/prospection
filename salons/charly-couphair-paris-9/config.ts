import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/barber/hero.jpg';
import aboutImg from '../_shared/barber/about.jpg';
import gallery1Img from '../_exemple/images/gallery-1.webp';
import gallery2Img from '../_exemple/images/gallery-2.webp';
import barberGalleryImg from '../_shared/barber/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: "Charly Coup'Hair",
    tagline:
      'Coiffure polyvalente, cheveux texturés, soins capillaires et barbier au cœur du 9e arrondissement.',
    description:
      "Situé rue Saint-Lazare à Paris 9e, Charly Coup'Hair accueille une clientèle mixte avec une attention particulière portée aux cheveux texturés et afro, aux lissages, colorations, brushings et à l'espace barbier.",
    logoText: "Charly Coup'Hair",
  },

  contact: {
    phone: '01 48 78 26 39',
    whatsapp: '',
    email: 'anneshabro@gmail.com',
    address: {
      street: '10 Rue Saint-Lazare',
      postalCode: '75009',
      city: 'Paris',
    },
    mapsQuery: "Charly Coup'Hair, 10 Rue Saint-Lazare, 75009 Paris, France",
  },

  hours: [],

  services: [
    {
      category: 'Coiffure & Texturés',
      items: [
        {
          name: 'Coupe sur mesure & coiffage',
          description: 'Coupe adaptée aux cheveux lisses, bouclés, crépus ou texturés.',
          price: 'Sur demande',
        },
        {
          name: 'Brushing & mise en forme',
          description: 'Brushing souple, lisse ou structuré avec soin protecteur.',
          price: 'Sur demande',
        },
        {
          name: 'Lissage & discipline du cheveu',
          description: 'Prestation sur mesure selon la nature et la longueur du cheveu.',
          price: 'Sur demande',
        },
        {
          name: 'Coloration & technique',
          description: 'Diagnostic couleur et application personnalisée au salon.',
          price: 'Sur demande',
        },
      ],
    },
    {
      category: 'Espace Barbier',
      items: [
        {
          name: 'Coupe homme & dégradé',
          description: 'Travail aux ciseaux et à la tondeuse avec finitions nettes.',
          price: 'Sur demande',
        },
        {
          name: 'Taille & soin de barbe',
          description: 'Traçage des contours et entretien de la barbe.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [
    {
      name: 'Shahriar Shabro',
      role: 'Direction & coiffure',
    },
  ],

  gallery: [
    { src: heroImg, alt: "Ambiance du salon Charly Coup'Hair à Paris 9e", caption: 'Rue Saint-Lazare · Paris 9e' },
    { src: aboutImg, alt: 'Savoir-faire barbier et coupe homme', caption: 'Espace coiffure & barbier' },
    { src: gallery1Img, alt: 'Coiffage lumineux et soin du cheveu', caption: 'Brushings & techniques' },
    { src: barberGalleryImg, alt: 'Accessoires de rasage et soin barbier', caption: 'Soin barbe & finitions' },
    { src: gallery2Img, alt: 'Coupe naturelle et mouvement', caption: 'Coupes sur mesure' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment prendre rendez-vous au salon ?',
      a: "Vous pouvez envoyer une demande via le formulaire de cette page ou contacter directement le salon par téléphone au 01 48 78 26 39.",
    },
    {
      q: 'Travaillez-vous sur cheveux texturés et afro ?',
      a: "Oui, l'équipe maîtrise aussi bien les cheveux texturés et afro que les coupes, brushings, lissages, colorations et prestations barbier.",
    },
    {
      q: 'Où se situe le salon ?',
      a: 'Le salon vous accueille au 10 Rue Saint-Lazare dans le 9e arrondissement de Paris.',
    },
  ],

  theme: {
    preset: 'noir-or',
  },

  booking: {
    mode: 'email',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: "Charly Coup'Hair — Coiffure & Barbier à Paris 9e (Démo)",
    description:
      "Charly Coup'Hair au 10 Rue Saint-Lazare à Paris 9e : coiffure mixte, cheveux texturés, lissages, colorations et barbier.",
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: "Charly Coup'Hair",
    siret: '41525293100019',
    publisherName: 'Shahriar Shabro',
    address: '10 Rue Saint-Lazare, 75009 Paris',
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
    eyebrow: 'Paris 9e · Rue Saint-Lazare',
    title: "Charly Coup'Hair",
    subtitle:
      'Coiffure mixte, expertise cheveux texturés, lissages, colorations et espace barbier au cœur du 9e.',
    image: heroImg,
    imageAlt: "Intérieur de salon coiffure et barbier pour Charly Coup'Hair",
  },

  about: {
    eyebrow: 'Le salon',
    heading: 'Un accueil attentif pour chaque nature de cheveu',
    paragraphs: [
      "Installé au 10 Rue Saint-Lazare dans le 9e arrondissement, Charly Coup'Hair réunit savoir-faire coiffure mixte, maîtrise des cheveux texturés et espace barbier.",
      'Chaque visite privilégie la qualité de l’accueil, l’écoute de vos habitudes et un résultat net facile à entretenir.',
    ],
    image: aboutImg,
    imageAlt: "Coupe et travail de précision chez Charly Coup'Hair",
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
