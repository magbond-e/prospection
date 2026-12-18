import type { DeepPartial, SiteLabels } from '@/types/salon';

/**
 * Libellés d'interface centralisés en français.
 * Aucun texte d'interface n'est codé en dur dans les composants :
 * tout peut être surchargé depuis `config.labels` dans `salons/<slug>/config.ts`.
 */
export const DEFAULT_LABELS: SiteLabels = {
  nav: {
    services: 'Prestations',
    about: 'Le salon',
    gallery: 'Galerie',
    team: 'Équipe',
    reviews: 'Avis',
    booking: 'Rendez-vous',
    info: 'Infos pratiques',
    faq: 'FAQ',
    bookCta: 'Prendre rendez-vous',
    menuOpenAria: 'Ouvrir le menu de navigation',
    menuCloseAria: 'Fermer le menu de navigation',
    skipToContent: 'Aller au contenu principal',
  },
  hero: {
    scrollLabel: 'Découvrir',
    primaryCta: 'Prendre rendez-vous',
    whatsappCta: 'Écrire sur WhatsApp',
    phoneCta: 'Appeler le salon',
    openNow: 'Ouvert maintenant',
    closedPrefix: 'Fermé',
    reopensTodayPrefix: 'rouvre à',
    reopensTomorrowPrefix: 'rouvre demain à',
    reopensDayPrefix: 'rouvre',
    closedLabel: 'Fermé actuellement',
  },
  about: {
    eyebrow: 'À propos',
    heading: 'Un lieu pensé pour prendre le temps',
  },
  services: {
    eyebrow: 'Carte des soins',
    heading: 'Prestations & tarifs',
    subtitle: 'Chaque rendez-vous débute par un diagnostic personnalisé adapté à votre texture de cheveu.',
    bookItemLabel: 'Réserver',
    durationUnit: 'min',
    priceOnRequest: 'Sur demande',
  },
  gallery: {
    eyebrow: 'Réalisations',
    heading: 'L’atelier en images',
    beforeAfterHeading: 'Transformations avant / après',
    beforeLabel: 'Avant',
    afterLabel: 'Après',
    sliderAriaLabel: 'Comparer avant et après',
    lightboxCloseAria: 'Fermer l’aperçu',
    lightboxPrevAria: 'Image précédente',
    lightboxNextAria: 'Image suivante',
    zoomLabel: 'Agrandir',
  },
  team: {
    eyebrow: 'Savoir-faire',
    heading: 'L’équipe du salon',
  },
  reviews: {
    eyebrow: 'Retours clients',
    heading: 'Ce qu’ils en pensent',
    prevAria: 'Avis précédent',
    nextAria: 'Avis suivant',
    ratingAriaPrefix: 'Note',
  },
  booking: {
    eyebrow: 'Réservation',
    heading: 'Demande de rendez-vous',
    disclaimer: 'Demande de rendez-vous — le salon vous confirme rapidement par retour de message.',
    steps: {
      services: 'Prestation',
      stylist: 'Coiffeur·se',
      datetime: 'Date & heure',
      details: 'Coordonnées',
    },
    step1Title: 'Choisissez une ou plusieurs prestations',
    step1EmptyWarning: 'Sélectionnez au moins une prestation pour continuer.',
    step1SelectedSingular: 'prestation sélectionnée',
    step1SelectedPlural: 'prestations sélectionnées',
    step2Title: 'Avec qui souhaitez-vous prendre rendez-vous ?',
    anyStylistTitle: 'Peu importe',
    anyStylistSubtitle: 'Selon les disponibilités de l’équipe',
    step3Title: 'Sélectionnez un jour et un créneau souhaité',
    chooseDateLabel: 'Jour souhaité',
    chooseSlotLabel: 'Créneau souhaité',
    closedDayLabel: 'Fermé',
    noSlotAvailable: 'Aucun créneau disponible sur cette journée, choisissez une autre date.',
    step4Title: 'Vos coordonnées & récapitulatif',
    fields: {
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Camille Laurent',
      phoneLabel: 'Téléphone *',
      phonePlaceholder: '06 12 34 56 78',
      emailLabel: 'Email (optionnel)',
      emailPlaceholder: 'camille@exemple.fr',
      messageLabel: 'Précisions (optionnel)',
      messagePlaceholder: 'Longueur actuelle, souhait particulier, contrainte horaire…',
    },
    validation: {
      nameRequired: 'Merci d’indiquer votre nom.',
      phoneRequired: 'Merci d’indiquer votre numéro de téléphone.',
      phoneInvalid: 'Format de téléphone invalide (ex. 06 12 34 56 78).',
      emailInvalid: 'Merci de vérifier l’adresse email saisie.',
      submitError: 'L’envoi a rencontré une erreur. Veuillez réessayer ou appeler le salon.',
    },
    summaryTitle: 'Récapitulatif de votre demande',
    summaryServicesLabel: 'Prestations',
    summaryStylistLabel: 'Coiffeur·se',
    summaryDateLabel: 'Créneau souhaité',
    summaryTotalLabel: 'Estimation',
    summaryDurationLabel: 'Durée estimée',
    prevButton: 'Retour',
    nextButton: 'Continuer',
    submitLabels: {
      whatsapp: 'Envoyer sur WhatsApp',
      email: 'Envoyer la demande',
      external: 'Finaliser la réservation',
      submitting: 'Envoi en cours…',
    },
    externalDirectHint: 'Vous préférez réserver directement sur la plateforme partenaire ?',
    externalDirectButton: 'Ouvrir l’agenda en ligne',
    confirmation: {
      title: 'Votre demande est prête',
      whatsappNote: 'WhatsApp devrait s’ouvrir avec votre récapitulatif pré-rempli. Si ce n’est pas le cas, utilisez le bouton ci-dessous.',
      emailSentNote: 'Votre demande a bien été transmise au salon. Vous recevrez une confirmation très prochainement.',
      mailtoNote: 'Votre messagerie va s’ouvrir avec le récapitulatif pré-rempli.',
      externalNote: 'L’agenda en ligne du salon va s’ouvrir dans un nouvel onglet. Vous pouvez copier le récapitulatif de vos choix.',
      openLinkButton: 'Ouvrir le lien maintenant',
      copySummaryButton: 'Copier le récapitulatif',
      copiedButton: 'Récapitulatif copié',
      newRequestButton: 'Faire une autre demande',
    },
  },
  info: {
    eyebrow: 'Visiter le salon',
    heading: 'Horaires & accès',
    hoursTitle: 'Horaires d’ouverture',
    todayBadge: 'Aujourd’hui',
    closedDayText: 'Fermé',
    addressTitle: 'Adresse',
    contactTitle: 'Contact direct',
    directionsGoogle: 'Google Maps',
    directionsApple: 'Apple Plans',
    mapTitlePrefix: 'Localisation de',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    heading: 'Bon à savoir',
  },
  footer: {
    navigationTitle: 'Navigation',
    socialsTitle: 'Réseaux',
    legalNoticeTitle: 'Mentions légales',
    privacyTitle: 'Politique de confidentialité',
    closeModalAria: 'Fermer la fenêtre',
    copyrightPrefix: '©',
    allRightsReserved: 'Tous droits réservés.',
    legalLabels: {
      companyName: 'Raison sociale',
      legalForm: 'Forme juridique',
      siret: 'SIRET',
      publisherName: 'Responsable de publication',
      address: 'Adresse',
      phone: 'Téléphone',
      email: 'Email',
      hostName: 'Hébergeur',
      privacyIntro: 'Ce site vitrine respecte votre vie privée conformément au Règlement Général sur la Protection des Données (RGPD).',
      privacyDataCollected: 'Les informations saisies dans le formulaire de demande de rendez-vous (nom, téléphone, email éventuel et message) servent uniquement à traiter votre demande de prise de contact avec le salon et ne sont ni cédées ni revendues à des tiers.',
      privacyCookiesNone: 'Ce site ne dépose aucun cookie publicitaire ni traceur de suivi par défaut.',
      privacyCookiesAnalytics: 'Un outil de mesure d’audience configuré par le salon peut être actif sans collecte publicitaire.',
      privacyRights: 'Vous pouvez demander l’accès, la rectification ou la suppression de vos données directement auprès du salon via ses coordonnées affichées sur cette page.',
    },
  },
  floating: {
    callLabel: 'Appeler',
    whatsappLabel: 'WhatsApp',
    bookLabel: 'Réserver',
    desktopWhatsappAria: 'Contacter le salon sur WhatsApp',
  },
};

function isPlainObject(item: unknown): item is Record<string, unknown> {
  return typeof item === 'object' && item !== null && !Array.isArray(item);
}

export function mergeLabels(overrides?: DeepPartial<SiteLabels>): SiteLabels {
  if (!overrides) return DEFAULT_LABELS;
  const mergeRec = <T extends Record<string, unknown>>(base: T, patch: DeepPartial<T>): T => {
    const out: Record<string, unknown> = { ...base };
    for (const key of Object.keys(patch)) {
      const patchVal = patch[key as keyof typeof patch];
      const baseVal = base[key as keyof typeof base];
      if (isPlainObject(baseVal) && isPlainObject(patchVal)) {
        out[key] = mergeRec(baseVal, patchVal as DeepPartial<typeof baseVal>);
      } else if (patchVal !== undefined) {
        out[key] = patchVal;
      }
    }
    return out as T;
  };
  return mergeRec(DEFAULT_LABELS as unknown as Record<string, unknown>, overrides as DeepPartial<Record<string, unknown>>) as unknown as SiteLabels;
}
