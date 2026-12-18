/**
 * Types complets de la configuration d'un salon.
 * Chaque dossier /salons/<slug>/config.ts exporte un objet respectant SalonConfig.
 */

export type ThemePreset =
  | 'noir-or'
  | 'nude-beige'
  | 'sauge'
  | 'rose-poudre'
  | 'bleu-nuit';

export type BookingMode = 'whatsapp' | 'email' | 'external';

export interface SalonAddress {
  street: string;
  postalCode: string;
  city: string;
}

export interface SalonIdentity {
  name: string;
  tagline: string;
  description: string;
  logoText: string;
  logoImage?: string;
}

export interface SalonContact {
  phone: string;
  /** Numéro WhatsApp au format international sans "+", ex. 33612345678 */
  whatsapp: string;
  email?: string;
  address: SalonAddress;
  /** Texte utilisé pour l'iframe Google Maps et les liens d'itinéraire */
  mapsQuery: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
}

export interface OpeningDay {
  day: string;
  open: string;
  close: string;
  /** Pause méridienne optionnelle (ex. breakStart: "12:30", breakEnd: "14:00") */
  breakStart?: string;
  breakEnd?: string;
  closed?: boolean;
  note?: string;
}

export interface ServiceItem {
  name: string;
  description?: string;
  /** Nombre (en euros) ou texte libre (ex. "À partir de 65 €", "Sur demande") */
  price?: number | string;
  /** Durée en minutes ou texte lisible */
  duration?: number | string;
}

export interface ServiceCategory {
  category: string;
  items: ServiceItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  bio?: string;
}

export type GalleryItem =
  | string
  | {
      src: string;
      alt?: string;
      caption?: string;
    };

export interface BeforeAfterItem {
  before: string;
  after: string;
  label?: string;
}

export interface ReviewItem {
  author: string;
  text: string;
  rating: number;
  source?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SalonTheme {
  preset: ThemePreset;
  headingFont?: string;
  bodyFont?: string;
}

export interface SalonBookingConfig {
  mode: BookingMode;
  /** Lien Planity, Booksy, Treatwell… (mode "external") */
  externalUrl?: string;
  /** Endpoint Formspree / Web3Forms (mode "email") */
  formEndpoint?: string;
  slotDurationMin: number;
  leadTimeHours: number;
  daysAhead: number;
}

export interface SalonSeo {
  title: string;
  description: string;
  city: string;
  ogImage?: string;
  noindex: boolean;
  priceRange?: string;
}

export interface SalonLegal {
  companyName: string;
  legalForm?: string;
  siret?: string;
  publisherName?: string;
  address?: string;
  hostName?: string;
}

export interface SalonSectionsVisibility {
  team: boolean;
  gallery: boolean;
  beforeAfter: boolean;
  reviews: boolean;
  faq: boolean;
}

export interface SalonStatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface SalonHeroConfig {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
}

export interface SalonAboutConfig {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  image?: string;
  imageAlt?: string;
  stats?: SalonStatItem[];
}

export interface SalonFooterConfig {
  creditText?: string;
  creditUrl?: string;
}

export interface SalonAnalyticsConfig {
  enabled: boolean;
  provider?: 'plausible' | 'umami' | 'custom';
  scriptUrl?: string;
  domain?: string;
  websiteId?: string;
}

export interface SiteLabels {
  nav: {
    services: string;
    about: string;
    gallery: string;
    team: string;
    reviews: string;
    booking: string;
    info: string;
    faq: string;
    bookCta: string;
    menuOpenAria: string;
    menuCloseAria: string;
    skipToContent: string;
  };
  hero: {
    scrollLabel: string;
    primaryCta: string;
    whatsappCta: string;
    phoneCta: string;
    openNow: string;
    closedPrefix: string;
    reopensTodayPrefix: string;
    reopensTomorrowPrefix: string;
    reopensDayPrefix: string;
    closedLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    bookItemLabel: string;
    durationUnit: string;
    priceOnRequest: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    beforeAfterHeading: string;
    beforeLabel: string;
    afterLabel: string;
    sliderAriaLabel: string;
    lightboxCloseAria: string;
    lightboxPrevAria: string;
    lightboxNextAria: string;
    zoomLabel: string;
  };
  team: {
    eyebrow: string;
    heading: string;
  };
  reviews: {
    eyebrow: string;
    heading: string;
    prevAria: string;
    nextAria: string;
    ratingAriaPrefix: string;
  };
  booking: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
    steps: {
      services: string;
      stylist: string;
      datetime: string;
      details: string;
    };
    step1Title: string;
    step1EmptyWarning: string;
    step1SelectedSingular: string;
    step1SelectedPlural: string;
    step2Title: string;
    anyStylistTitle: string;
    anyStylistSubtitle: string;
    step3Title: string;
    chooseDateLabel: string;
    chooseSlotLabel: string;
    closedDayLabel: string;
    noSlotAvailable: string;
    step4Title: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    validation: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      submitError: string;
    };
    summaryTitle: string;
    summaryServicesLabel: string;
    summaryStylistLabel: string;
    summaryDateLabel: string;
    summaryTotalLabel: string;
    summaryDurationLabel: string;
    prevButton: string;
    nextButton: string;
    submitLabels: {
      whatsapp: string;
      email: string;
      external: string;
      submitting: string;
    };
    externalDirectHint: string;
    externalDirectButton: string;
    confirmation: {
      title: string;
      whatsappNote: string;
      emailSentNote: string;
      mailtoNote: string;
      externalNote: string;
      openLinkButton: string;
      copySummaryButton: string;
      copiedButton: string;
      newRequestButton: string;
    };
  };
  info: {
    eyebrow: string;
    heading: string;
    hoursTitle: string;
    todayBadge: string;
    closedDayText: string;
    addressTitle: string;
    contactTitle: string;
    directionsGoogle: string;
    directionsApple: string;
    mapTitlePrefix: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
  };
  footer: {
    navigationTitle: string;
    socialsTitle: string;
    legalNoticeTitle: string;
    privacyTitle: string;
    closeModalAria: string;
    copyrightPrefix: string;
    allRightsReserved: string;
    legalLabels: {
      companyName: string;
      legalForm: string;
      siret: string;
      publisherName: string;
      address: string;
      phone: string;
      email: string;
      hostName: string;
      privacyIntro: string;
      privacyDataCollected: string;
      privacyCookiesNone: string;
      privacyCookiesAnalytics: string;
      privacyRights: string;
    };
  };
  floating: {
    callLabel: string;
    whatsappLabel: string;
    bookLabel: string;
    desktopWhatsappAria: string;
  };
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export interface SalonConfig {
  identity: SalonIdentity;
  contact: SalonContact;
  hours: OpeningDay[];
  services: ServiceCategory[];
  team: TeamMember[];
  gallery: GalleryItem[];
  beforeAfter?: BeforeAfterItem[];
  reviews: ReviewItem[];
  faq: FaqItem[];
  theme: SalonTheme;
  booking: SalonBookingConfig;
  seo: SalonSeo;
  legal: SalonLegal;
  sections: SalonSectionsVisibility;
  hero?: SalonHeroConfig;
  about?: SalonAboutConfig;
  marquee?: string[];
  footer?: SalonFooterConfig;
  analytics?: SalonAnalyticsConfig;
  labels?: DeepPartial<SiteLabels>;
}
