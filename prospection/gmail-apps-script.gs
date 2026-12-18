/**
 * Prospection Salons — Création de brouillons Gmail (et envoi espacé optionnel).
 * Généré automatiquement par scripts/build-outreach.mjs — zéro projet Google Cloud ni OAuth manuel.
 *
 * PROCÉDURE RAPIDE :
 * 1. Ouvrez https://script.google.com -> Nouveau projet -> collez tout ce fichier.
 * 2. Sélectionnez la fonction "creerBrouillonsGmail" puis cliquez sur Exécuter.
 * 3. Vérifiez les 20 brouillons dans Gmail > Brouillons avant tout envoi.
 */

// Garde-fou : l'envoi automatique reste DÉSACTIVÉ par défaut.
var ALLOW_AUTO_SEND = false;
var MAX_SEND_PER_RUN = 10;       // Plafond par exécution (reste sous la limite Apps Script de 6 min)
var DELAY_BETWEEN_MS = 20000;    // Pause de 20 secondes entre chaque envoi (si ALLOW_AUTO_SEND = true)
var TEST_RECIPIENT_OVERRIDE = ''; // Mettre votre propre email ici pour tester avant envoi réel

var PROSPECTS_OUTREACH = [
  {
    "id": "P01",
    "slug": "charly-couphair-paris-9",
    "nom": "Charly Coup'Hair",
    "email": "anneshabro@gmail.com",
    "demoUrl": "https://demo.magbonde.site/charly-couphair-paris-9/",
    "subject": "Votre site Charly Coup'Hair ne répond plus (aperçu gratuit)",
    "body": "Bonjour Shahriar,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (charlycouphair.fr) ne s'affiche plus (domaine expiré / introuvable).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/charly-couphair-paris-9/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P02",
    "slug": "effiscience-paris-6",
    "nom": "Effiscience",
    "email": "reservations@effiscience.paris",
    "demoUrl": "https://demo.magbonde.site/effiscience-paris-6/",
    "subject": "Votre site Effiscience ne répond plus (aperçu gratuit)",
    "body": "Bonjour Zhenyang,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (www.effiscience.paris) ne s'affiche plus (erreur serveur HTTP 500).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/effiscience-paris-6/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P05",
    "slug": "john-landot-boulogne",
    "nom": "John Landot",
    "email": "john.landot@orange.fr",
    "demoUrl": "https://demo.magbonde.site/john-landot-boulogne/",
    "subject": "Votre site John Landot ne répond plus (aperçu gratuit)",
    "body": "Bonjour John,\n\nEn regardant votre fiche locale à Boulogne-Billancourt, j'ai remarqué que le lien vers votre site (landot-john.business.site) ne s'affiche plus (ancienne page Google Business supprimée (erreur 404)).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/john-landot-boulogne/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P08",
    "slug": "samy-coiffure-saint-denis",
    "nom": "Barber Shop Samy Coiffure",
    "email": "samy.coiffure93@gmail.com",
    "demoUrl": "https://demo.magbonde.site/samy-coiffure-saint-denis/",
    "subject": "Votre site Barber Shop Samy Coiffure ne répond plus (aperçu gratuit)",
    "body": "Bonjour Ali,\n\nEn regardant votre fiche locale à Saint-Denis, j'ai remarqué que le lien vers votre site (samycoiffure.fr) ne s'affiche plus (alerte de sécurité SSL dans le navigateur).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/samy-coiffure-saint-denis/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P03",
    "slug": "tiff-n-co-paris-16",
    "nom": "Tiff 'n Co",
    "email": "sarlaulem@yahoo.fr",
    "demoUrl": "https://demo.magbonde.site/tiff-n-co-paris-16/",
    "subject": "Votre site Tiff 'n Co ne répond plus (aperçu gratuit)",
    "body": "Bonjour Boris,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (dylentab.fr) ne s'affiche plus (site inaccessible (délai de réponse dépassé)).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/tiff-n-co-paris-16/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P04",
    "slug": "le-nombre-dor-paris-14",
    "nom": "Le Nombre d'Or",
    "email": "salonlenombredor@gmail.com",
    "demoUrl": "https://demo.magbonde.site/le-nombre-dor-paris-14/",
    "subject": "Votre site Le Nombre d'Or ne répond plus (aperçu gratuit)",
    "body": "Bonjour l'équipe de Le Nombre d'Or,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (lenombredor.mytreatwell.fr) ne s'affiche plus (page introuvable (erreur 404)).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/le-nombre-dor-paris-14/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P07",
    "slug": "lynaya-coiffure-meudon",
    "nom": "Lyn'aya Coiffure",
    "email": "lynayacoiffure@gmail.com",
    "demoUrl": "https://demo.magbonde.site/lynaya-coiffure-meudon/",
    "subject": "Votre site Lyn'aya Coiffure ne répond plus (aperçu gratuit)",
    "body": "Bonjour Julie,\n\nEn regardant votre fiche locale à Meudon, j'ai remarqué que le lien vers votre site (lynayacoiffure.com) ne s'affiche plus (erreur serveur HTTP 500 sur lynayacoiffure.com et domaine lyanacoiffure.fr introuvable).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/lynaya-coiffure-meudon/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P09",
    "slug": "epil-house-ivry",
    "nom": "Epil House",
    "email": "contact@epilhouse.fr",
    "demoUrl": "https://demo.magbonde.site/epil-house-ivry/",
    "subject": "Votre site Epil House ne répond plus (aperçu gratuit)",
    "body": "Bonjour l'équipe d'Epil House,\n\nEn regardant votre fiche locale à Ivry-sur-Seine, j'ai remarqué que le lien vers votre site (epilhouse.fr/centre-seine) ne s'affiche plus (erreur serveur HTTP 520).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/epil-house-ivry/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P12",
    "slug": "inventif-coiffure-paris-12",
    "nom": "Inven'tif Coiffure",
    "email": "inventifcoiffureparis@gmail.com",
    "demoUrl": "https://demo.magbonde.site/inventif-coiffure-paris-12/",
    "subject": "Votre site Inven'tif Coiffure ne répond plus (aperçu gratuit)",
    "body": "Bonjour Kamal,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (inventifcoiffureparis.wixsite.com/website) ne s'affiche plus (page introuvable (erreur 404)).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/inventif-coiffure-paris-12/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P13",
    "slug": "reny-coiffure-paris-12",
    "nom": "Reny Coiffure",
    "email": "reny.coiffure@gmail.com",
    "demoUrl": "https://demo.magbonde.site/reny-coiffure-paris-12/",
    "subject": "Votre site Reny Coiffure ne répond plus (aperçu gratuit)",
    "body": "Bonjour Renyuan,\n\nEn regardant votre fiche locale à Paris, j'ai remarqué que le lien vers votre site (renycoiffure.wixsite.com/my-site) ne s'affiche plus (page introuvable (erreur 404)).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/reny-coiffure-paris-12/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P14",
    "slug": "alyn-beaute-le-pecq",
    "nom": "Alyn Beauté",
    "email": "alyn.beaute@gmail.com",
    "demoUrl": "https://demo.magbonde.site/alyn-beaute-le-pecq/",
    "subject": "Votre site Alyn Beauté ne répond plus (aperçu gratuit)",
    "body": "Bonjour Ghiles,\n\nEn regardant votre fiche locale à Le Pecq, j'ai remarqué que le lien vers votre site (alynbeaute.fr) ne s'affiche plus (alerte de sécurité SSL dans le navigateur).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/alyn-beaute-le-pecq/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P15",
    "slug": "toij-versailles",
    "nom": "Toi.J",
    "email": "juliethoi1006@gmail.com",
    "demoUrl": "https://demo.magbonde.site/toij-versailles/",
    "subject": "Votre site Toi.J ne répond plus (aperçu gratuit)",
    "body": "Bonjour Julie,\n\nEn regardant votre fiche locale à Versailles, j'ai remarqué que le lien vers votre site (www.toij.net) ne s'affiche plus (alerte de sécurité SSL dans le navigateur).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/toij-versailles/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P16",
    "slug": "institut-oceane-chatou",
    "nom": "Institut Océane",
    "email": "contact@institut-oceane.fr",
    "demoUrl": "https://demo.magbonde.site/institut-oceane-chatou/",
    "subject": "Votre site Institut Océane ne répond plus (aperçu gratuit)",
    "body": "Bonjour Océane,\n\nEn regardant votre fiche locale à Chatou, j'ai remarqué que le lien vers votre site (www.institut-oceane.fr) ne s'affiche plus (alerte de sécurité SSL et erreur serveur HTTP 503).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/institut-oceane-chatou/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P18",
    "slug": "atmosphere-viroflay",
    "nom": "Atmosphère",
    "email": "atmosphere.v@gmail.com",
    "demoUrl": "https://demo.magbonde.site/atmosphere-viroflay/",
    "subject": "Votre site Atmosphère ne répond plus (aperçu gratuit)",
    "body": "Bonjour Van Thai,\n\nEn regardant votre fiche locale à Viroflay, j'ai remarqué que le lien vers votre site (www.atmosphere-viroflay.com) ne s'affiche plus (domaine expiré / introuvable).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/atmosphere-viroflay/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P19",
    "slug": "nouvelhair-viroflay",
    "nom": "Nouvel'Hair",
    "email": "manuelateixeira@orange.fr",
    "demoUrl": "https://demo.magbonde.site/nouvelhair-viroflay/",
    "subject": "Votre site Nouvel'Hair ne répond plus (aperçu gratuit)",
    "body": "Bonjour l'équipe de Nouvel'Hair,\n\nEn regardant votre fiche locale à Viroflay, j'ai remarqué que le lien vers votre site (www.nouvelhair-viroflay.fr) ne s'affiche plus (domaine expiré / introuvable).\n\nComme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : https://demo.magbonde.site/nouvelhair-viroflay/\n\nDites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.\n\nBien cordialement,\nUlrich\n\nPour ne plus être recontacté(e), répondez simplement « Stop »."
  },
  {
    "id": "P21",
    "slug": "princess-beauty-paris-5",
    "nom": "Princess Beauty",
    "email": "pro.princessbeauty@gmail.com",
    "demoUrl": "https://demo.magbonde.site/princess-beauty-paris-5/",
    "subject": "Une vitrine pour Princess Beauty à Paris (maquette prête)",
    "body": "Bonjour Emma,\n\nJe suis tombé sur Princess Beauty à Paris et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers Planity sans avoir encore de site vitrine à votre nom sur Google.\n\nPour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : https://demo.magbonde.site/princess-beauty-paris-5/\n\nEst-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?\n\nBien cordialement,\nUlrich\n\nSi vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop »."
  },
  {
    "id": "P22",
    "slug": "bloom-beauty-bar-paris-15",
    "nom": "Bloom Beauty Bar",
    "email": "bloomparis.beautybar@gmail.com",
    "demoUrl": "https://demo.magbonde.site/bloom-beauty-bar-paris-15/",
    "subject": "Une vitrine pour Bloom Beauty Bar à Paris (maquette prête)",
    "body": "Bonjour Marion,\n\nJe suis tombé sur Bloom Beauty Bar à Paris et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers Planity, Treatwell, Fresha et Instagram sans avoir encore de site vitrine à votre nom sur Google.\n\nPour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : https://demo.magbonde.site/bloom-beauty-bar-paris-15/\n\nEst-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?\n\nBien cordialement,\nUlrich\n\nSi vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop »."
  },
  {
    "id": "P23",
    "slug": "cosy-girls-paris-11",
    "nom": "Cosy Girls",
    "email": "halaouikhadija@gmail.com",
    "demoUrl": "https://demo.magbonde.site/cosy-girls-paris-11/",
    "subject": "Une vitrine pour Cosy Girls à Paris (maquette prête)",
    "body": "Bonjour Khadija,\n\nJe suis tombé sur Cosy Girls à Paris et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers Planity, Treatwell et Instagram sans avoir encore de site vitrine à votre nom sur Google.\n\nPour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : https://demo.magbonde.site/cosy-girls-paris-11/\n\nEst-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?\n\nBien cordialement,\nUlrich\n\nSi vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop »."
  },
  {
    "id": "P24",
    "slug": "gentleman-barber-paris-11",
    "nom": "Gentleman Barber Shop",
    "email": "gentleman_barber_shop@outlook.fr",
    "demoUrl": "https://demo.magbonde.site/gentleman-barber-paris-11/",
    "subject": "Une vitrine pour Gentleman Barber Shop à Paris (maquette prête)",
    "body": "Bonjour Kheireddine,\n\nJe suis tombé sur Gentleman Barber Shop à Paris et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers Treatwell et Fresha sans avoir encore de site vitrine à votre nom sur Google.\n\nPour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : https://demo.magbonde.site/gentleman-barber-paris-11/\n\nEst-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?\n\nBien cordialement,\nUlrich\n\nSi vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop »."
  },
  {
    "id": "P27",
    "slug": "fads-coiffure-paris-15",
    "nom": "Fad's Maison de Coiffure",
    "email": "fadichahwan007@gmail.com",
    "demoUrl": "https://demo.magbonde.site/fads-coiffure-paris-15/",
    "subject": "Une vitrine pour Fad's Maison de Coiffure à Paris (maquette prête)",
    "body": "Bonjour Fadi,\n\nJe suis tombé sur Fad's Maison de Coiffure à Paris et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers Planity sans avoir encore de site vitrine à votre nom sur Google.\n\nPour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : https://demo.magbonde.site/fads-coiffure-paris-15/\n\nEst-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?\n\nBien cordialement,\nUlrich\n\nSi vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop »."
  }
];

function validateItem_(item) {
  if (!item.email || item.email.indexOf('@') === -1) {
    throw new Error('E-mail invalide pour ' + item.id);
  }
  if (/\[[^\]]+\]/.test(item.subject) || /\[[^\]]+\]/.test(item.body)) {
    throw new Error('Crochet non remplacé détecté pour ' + item.id);
  }
  if (!/\bstop\b/i.test(item.body)) {
    throw new Error('Mention Stop manquante pour ' + item.id);
  }
  if (item.body.indexOf('https://demo.magbonde.site/') === -1) {
    throw new Error('URL demo.magbonde.site manquante pour ' + item.id);
  }
}

function getExistingDraftKeys_() {
  var keys = {};
  var drafts = GmailApp.getDrafts();
  for (var i = 0; i < drafts.length; i++) {
    var msg = drafts[i].getMessage();
    var to = (msg.getTo() || '').toLowerCase();
    var subj = (msg.getSubject() || '').trim();
    keys[to + '::' + subj] = true;
  }
  return keys;
}

/**
 * ÉTAPE PRINCIPALE (RECOMMANDÉE) : crée les 20 brouillons dans Gmail sans rien envoyer.
 */
function creerBrouillonsGmail() {
  var existing = getExistingDraftKeys_();
  var created = 0;
  var skipped = 0;

  for (var i = 0; i < PROSPECTS_OUTREACH.length; i++) {
    var item = PROSPECTS_OUTREACH[i];
    validateItem_(item);

    var targetEmail = TEST_RECIPIENT_OVERRIDE ? TEST_RECIPIENT_OVERRIDE : item.email;
    var dedupKey = targetEmail.toLowerCase() + '::' + item.subject.trim();
    if (existing[dedupKey]) {
      Logger.log('[SKIP] Brouillon déjà présent : ' + item.id + ' (' + targetEmail + ')');
      skipped++;
      continue;
    }

    GmailApp.createDraft(targetEmail, item.subject, item.body);
    existing[dedupKey] = true;
    created++;
    Logger.log('[OK] Brouillon créé : ' + item.id + ' -> ' + targetEmail);
  }

  Logger.log('Terminé : ' + created + ' brouillon(s) créé(s), ' + skipped + ' déjà présent(s).');
}

/**
 * OPTIONNEL : envoi espacé avec plafond et mémoire anti-doublon.
 * Pour l'activer, passez ALLOW_AUTO_SEND à true ci-dessus et enregistrez.
 */
function envoyerAvecPlafond() {
  if (!ALLOW_AUTO_SEND) {
    throw new Error(
      'Envoi automatique désactivé par sécurité (ALLOW_AUTO_SEND = false). ' +
      'Utilisez creerBrouillonsGmail() ou passez ALLOW_AUTO_SEND à true.'
    );
  }

  var props = PropertiesService.getUserProperties();
  var sentMap = JSON.parse(props.getProperty('OUTREACH_SENT_IDS') || '{}');
  var sentThisRun = 0;

  for (var i = 0; i < PROSPECTS_OUTREACH.length; i++) {
    if (sentThisRun >= MAX_SEND_PER_RUN) {
      Logger.log('Plafond atteint (' + MAX_SEND_PER_RUN + ' envois). Relancez plus tard pour la suite.');
      break;
    }

    var item = PROSPECTS_OUTREACH[i];
    validateItem_(item);

    if (sentMap[item.id]) {
      Logger.log('[SKIP] Déjà envoyé : ' + item.id);
      continue;
    }

    var targetEmail = TEST_RECIPIENT_OVERRIDE ? TEST_RECIPIENT_OVERRIDE : item.email;
    GmailApp.sendEmail(targetEmail, item.subject, item.body);

    sentMap[item.id] = new Date().toISOString();
    props.setProperty('OUTREACH_SENT_IDS', JSON.stringify(sentMap));
    sentThisRun++;
    Logger.log('[ENVOYÉ] ' + item.id + ' -> ' + targetEmail);

    if (sentThisRun < MAX_SEND_PER_RUN && i < PROSPECTS_OUTREACH.length - 1) {
      Utilities.sleep(DELAY_BETWEEN_MS);
    }
  }

  Logger.log('Batch terminé : ' + sentThisRun + ' e-mail(s) envoyé(s).');
}

/**
 * Utilitaire : remet à zéro l'historique des envois mémorisés (si besoin après un test).
 */
function reinitialiserHistoriqueEnvois() {
  PropertiesService.getUserProperties().deleteProperty('OUTREACH_SENT_IDS');
  Logger.log('Historique OUTREACH_SENT_IDS réinitialisé.');
}
