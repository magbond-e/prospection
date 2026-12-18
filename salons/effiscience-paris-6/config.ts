import type { SalonConfig } from '../../src/types/salon';
import heroImg from '../_shared/beaute/hero.jpg';
import aboutImg from '../_shared/beaute/about.jpg';
import gallery1Img from '../_shared/beaute/gallery-1.jpg';

export const salonConfig: SalonConfig = {
  identity: {
    name: 'Effiscience',
    tagline:
      'Centre de cryothérapie, drainage lymphatique, massages et soins du visage près de Montparnasse à Paris 6e.',
    description:
      'Installé rue Littré à deux pas de Montparnasse, Effiscience accompagne votre bien-être et la beauté de votre peau grâce à des protocoles ciblés de cryothérapie, drainage lymphatique, massages et soins visage.',
    logoText: 'Effiscience',
  },

  contact: {
    phone: '06 66 49 93 44',
    whatsapp: '33666499344',
    email: 'reservations@effiscience.paris',
    address: {
      street: '10 Rue Littré',
      postalCode: '75006',
      city: 'Paris',
    },
    mapsQuery: 'Effiscience, 10 Rue Littré, 75006 Paris, France',
  },

  hours: [],

  services: [
    {
      category: 'Cryothérapie & Corps',
      items: [
        {
          name: 'Séance de cryothérapie',
          description: 'Protocole bien-être, récupération et tonicité corporelle.',
          price: 'Sur demande',
        },
        {
          name: 'Drainage lymphatique',
          description: 'Soin ciblé pour la légèreté, la circulation et le galbe.',
          price: 'Sur demande',
        },
      ],
    },
    {
      category: 'Soins Visage & Massages',
      items: [
        {
          name: 'Soin du visage sur mesure',
          description: 'Protocole adapté aux besoins et à la sensibilité de votre peau.',
          price: 'Sur demande',
        },
        {
          name: 'Massage bien-être',
          description: 'Moment de détente et de relâchement musculaire au calme.',
          price: 'Sur demande',
        },
      ],
    },
  ],

  team: [
    { name: 'Zhenyang Chen', role: 'Co-direction' },
    { name: 'Laurette Ivain', role: 'Co-direction' },
  ],

  gallery: [
    { src: heroImg, alt: 'Espace calme et épuré pour Effiscience à Paris 6e', caption: '10 Rue Littré · Paris 6e' },
    { src: aboutImg, alt: 'Cabine de soins visage et détente', caption: 'Cabine de soins dédiée' },
    { src: gallery1Img, alt: 'Détail des soins et textures', caption: 'Protocoles esthétiques' },
  ],

  beforeAfter: [],
  reviews: [],

  faq: [
    {
      q: 'Comment réserver une séance chez Effiscience ?',
      a: 'Envoyez votre demande directement par WhatsApp via le formulaire ou contactez le centre au 06 66 49 93 44.',
    },
    {
      q: 'Où se trouve le centre ?',
      a: 'Effiscience vous accueille au 10 Rue Littré dans le 6e arrondissement de Paris, près de Montparnasse.',
    },
  ],

  theme: {
    preset: 'noir-or',
  },

  booking: {
    mode: 'whatsapp',
    slotDurationMin: 30,
    leadTimeHours: 2,
    daysAhead: 14,
  },

  seo: {
    title: 'Effiscience — Cryothérapie & Soins de beauté à Paris 6e (Démo)',
    description:
      'Centre Effiscience au 10 Rue Littré, Paris 6e : cryothérapie, drainage lymphatique, massages et soins du visage.',
    city: 'Paris',
    ogImage: heroImg,
    noindex: true,
  },

  legal: {
    companyName: 'Effiscience',
    siret: '88985788400015',
    publisherName: 'Zhenyang Chen / Laurette Ivain',
    address: '10 Rue Littré, 75006 Paris',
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
    eyebrow: 'Paris 6e · Montparnasse',
    title: 'Effiscience',
    subtitle:
      'Cryothérapie, drainage lymphatique, massages et soins visage dans un cadre soigné rue Littré.',
    image: heroImg,
    imageAlt: 'Espace bien-être et soins de beauté Effiscience à Paris 6e',
  },

  about: {
    eyebrow: 'Le centre',
    heading: 'Précision, hygiène et soins sur mesure',
    paragraphs: [
      'À deux pas de Montparnasse au 10 Rue Littré, Effiscience associe techniques esthétiques ciblées et approche apaisante du soin.',
      'Cryothérapie, drainage lymphatique, massages et soins du visage sont réalisés dans un environnement reconnu pour son niveau d’hygiène et la qualité de l’accueil.',
    ],
    image: aboutImg,
    imageAlt: 'Cabine de soin visage et corps Effiscience',
  },

  footer: {
    creditText: 'Maquette de démonstration',
  },
};
