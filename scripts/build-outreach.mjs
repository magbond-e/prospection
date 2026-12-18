import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const defaultProspectsPath = path.resolve(rootDir, 'prospection', 'prospects-paris-idf.json');
const defaultOutJsonPath = path.resolve(rootDir, 'prospection', 'outreach-20.json');
const defaultOutCsvPath = path.resolve(rootDir, 'prospection', 'outreach-20.csv');
const defaultOutGasPath = path.resolve(rootDir, 'prospection', 'gmail-apps-script.gs');

const DEFAULT_DEMO_BASE_URL = 'https://demo.magbonde.site';
const DEFAULT_SENDER_NAME = 'Ulrich';

/**
 * Normalise le nom d'affichage du salon (ex. enlève les précisions entre parenthèses redondantes
 * du type "Bloom (Bloom Beauty Bar)" -> "Bloom Beauty Bar").
 */
function getDisplayName(prospect) {
  if (prospect.id === 'P22') return 'Bloom Beauty Bar';
  return prospect.nom.trim();
}

/**
 * Extrait un prénom exploitable pour la salutation, ou null si dirigeant absent.
 */
function extractFirstName(dirigeant) {
  const raw = (dirigeant || '').trim();
  if (!raw) return null;

  const primary = raw.split('/')[0].replace(/\([^)]*\)/g, '').trim();
  if (!primary) return null;

  const parts = primary.split(/\s+/);
  if (parts.length >= 3 && parts[0].toLowerCase() === 'van') {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

function buildGreeting(prospect) {
  const firstName = extractFirstName(prospect.dirigeant);
  if (firstName) {
    return {
      salutation: `Bonjour ${firstName},`,
      usedFallback: false,
      firstName,
    };
  }

  const displayName = getDisplayName(prospect);
  const startsWithVowelOrH = /^[aeiouyhàâäéèêëîïôöùûü]/i.test(displayName);
  const prefix = startsWithVowelOrH ? "l'équipe d'" : "l'équipe de ";
  return {
    salutation: `Bonjour ${prefix}${displayName},`,
    usedFallback: true,
    firstName: null,
  };
}

function getPriorityTier(prospect) {
  const p = (prospect.priorite || '').trim().toUpperCase();
  if (p.startsWith('P1')) return 'P1';
  if (p.startsWith('P2')) return 'P2';
  if (p.startsWith('P3')) return 'P3';
  return 'OTHER';
}

function isValidEmailFormat(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email || '').trim());
}

/**
 * Détecte si l'adresse e-mail du prospect utilise le même domaine que celui marqué NXDOMAIN.
 */
function hasEmailOnNxdomain(prospect) {
  const email = (prospect.email || '').trim().toLowerCase();
  const domain = email.split('@')[1] || '';
  if (!domain) return false;
  const tech = (prospect.detail_technique || '').toLowerCase();
  const urlField = (prospect.url_ou_plateforme || '').toLowerCase();
  return tech.includes('nxdomain') && urlField.includes(domain);
}

/**
 * Extrait l'URL principale et le libellé d'erreur humain pour le Modèle A (P1).
 */
function extractBrokenSiteDetails(prospect) {
  const rawUrlField = (prospect.url_ou_plateforme || '').trim();
  const stat = (prospect.statut_site || '').toLowerCase();
  const tech = (prospect.detail_technique || '').toLowerCase();

  let oldUrl = rawUrlField
    .split('·')[0]
    .replace(/\([^)]*\)/g, '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');

  // P07 contient deux domaines séparés par "/" : on cite le domaine exact correspondant au nom du salon
  if (prospect.id === 'P07') {
    oldUrl = 'lynayacoiffure.com';
  }

  let errorLabel = 'page inaccessible';
  if (prospect.id === 'P07') {
    errorLabel = 'erreur serveur HTTP 500 sur lynayacoiffure.com et domaine lyanacoiffure.fr introuvable';
  } else if (stat.includes('nxdomain') || stat.includes('expiré')) {
    errorLabel = 'domaine expiré / introuvable';
  } else if (stat.includes('500')) {
    errorLabel = 'erreur serveur HTTP 500';
  } else if (stat.includes('520')) {
    errorLabel = 'erreur serveur HTTP 520';
  } else if (stat.includes('503')) {
    errorLabel = 'alerte de sécurité SSL et erreur serveur HTTP 503';
  } else if (stat.includes('404') && oldUrl.includes('business.site')) {
    errorLabel = 'ancienne page Google Business supprimée (erreur 404)';
  } else if (stat.includes('404')) {
    errorLabel = 'page introuvable (erreur 404)';
  } else if (stat.includes('timeout')) {
    errorLabel = 'site inaccessible (délai de réponse dépassé)';
  } else if (stat.includes('ssl') || tech.includes('ssl') || tech.includes('tls')) {
    errorLabel = 'alerte de sécurité SSL dans le navigateur';
  }

  return { oldUrl, errorLabel };
}

/**
 * Formate proprement les plateformes tierces présentes pour le Modèle B (P2).
 */
function formatPlatformsLabel(prospect) {
  const raw = (prospect.url_ou_plateforme || '').trim();
  const known = [];
  if (/planity/i.test(raw)) known.push('Planity');
  if (/treatwell/i.test(raw)) known.push('Treatwell');
  if (/fresha/i.test(raw)) known.push('Fresha');
  if (/instagram/i.test(raw)) known.push('Instagram');
  if (/facebook/i.test(raw)) known.push('Facebook');
  if (/pagesjaunes/i.test(raw)) known.push('PagesJaunes');

  if (known.length === 0) return 'les plateformes de réservation';
  if (known.length === 1) return known[0];
  if (known.length === 2) return `${known[0]} et ${known[1]}`;
  return `${known.slice(0, -1).join(', ')} et ${known[known.length - 1]}`;
}

/**
 * Extrait le sous-domaine Wix / Square pour le Modèle C (P3).
 */
function extractFreeSubdomainUrl(prospect) {
  const raw = (prospect.url_ou_plateforme || '').trim();
  const firstSegment = raw.split('·')[0].replace(/\([^)]*\)/g, '').trim();
  return firstSegment.replace(/^https?:\/\//i, '').replace(/\/+$/, '') || 'votre sous-domaine gratuit';
}

function buildSignatureBlock(senderName, senderPhone) {
  const lines = ['Bien cordialement,', senderName];
  if (senderPhone && senderPhone.trim()) {
    lines.push(senderPhone.trim());
  }
  return lines.join('\n');
}

function buildEmailContent(prospect, demoUrl, senderName, senderPhone) {
  const tier = getPriorityTier(prospect);
  const displayName = getDisplayName(prospect);
  const { salutation, usedFallback, firstName } = buildGreeting(prospect);
  const signature = buildSignatureBlock(senderName, senderPhone);

  let modele = 'A';
  let subject = '';
  let body = '';

  if (tier === 'P1') {
    modele = 'A (P1 - Site HS)';
    const { oldUrl, errorLabel } = extractBrokenSiteDetails(prospect);
    subject = `Votre site ${displayName} ne répond plus (aperçu gratuit)`;
    body = [
      salutation,
      '',
      `En regardant votre fiche locale à ${prospect.ville}, j'ai remarqué que le lien vers votre site (${oldUrl}) ne s'affiche plus (${errorLabel}).`,
      '',
      `Comme beaucoup de clients cherchent d'abord le salon sur téléphone avant de réserver, j'ai pris 15 minutes pour monter une maquette gratuite de remplacement avec vos coordonnées et votre présentation : ${demoUrl}`,
      '',
      `Dites-moi simplement si vous voulez qu'on l'ajuste ensemble (5–10 minutes au téléphone ou par mail), sans engagement.`,
      '',
      signature,
      '',
      'Pour ne plus être recontacté(e), répondez simplement « Stop ».',
    ].join('\n');
  } else if (tier === 'P2') {
    modele = 'B (P2 - Aucun site)';
    const platformLabel = formatPlatformsLabel(prospect);
    subject = `Une vitrine pour ${displayName} à ${prospect.ville} (maquette prête)`;
    body = [
      salutation,
      '',
      `Je suis tombé sur ${displayName} à ${prospect.ville} et sur vos très bons retours clients, et j'ai vu que vous redirigez uniquement vers ${platformLabel} sans avoir encore de site vitrine à votre nom sur Google.`,
      '',
      `Pour vous montrer ce qu'une vitrine rapide sur mobile apporterait à votre image (sans commission sur vos appels ou demandes directes), je vous ai préparé une maquette gratuite : ${demoUrl}`,
      '',
      'Est-ce que cela vous intéresserait qu’on échange 10 minutes cette semaine ?',
      '',
      signature,
      '',
      'Si vous ne souhaitez plus recevoir de message de ma part, répondez simplement « Stop ».',
    ].join('\n');
  } else {
    modele = 'C (P3 - Sous-domaine gratuit)';
    const freeUrl = extractFreeSubdomainUrl(prospect);
    subject = `Idée de refonte mobile pour ${displayName}`;
    body = [
      salutation,
      '',
      `J'ai consulté votre page actuelle (${freeUrl}) et j'ai noté qu'elle repose encore sur un sous-domaine gratuit sans nom de domaine dédié.`,
      '',
      `Je vous ai préparé une proposition de site vitrine sur mesure (chargement instantané sur mobile, thème adapté au style du salon, demande de rendez-vous fluide) visible ici : ${demoUrl}`,
      '',
      'Si le style vous parle, je vous explique en 10 minutes comment le mettre en ligne sous votre propre adresse .fr.',
      '',
      signature,
      '',
      'Répondez « Stop » si vous préférez ne plus être contacté(e).',
    ].join('\n');
  }

  return { modele, subject, body, salutation, usedFallback, firstName };
}

function collectProspectAnomalies(prospect) {
  const notes = [];
  if (!(prospect.dirigeant || '').trim()) {
    notes.push('Dirigeant manquant -> fallback équipe');
  }
  if (hasEmailOnNxdomain(prospect)) {
    notes.push('Email sur domaine NXDOMAIN (risque élevé de bounce)');
  } else if (
    getPriorityTier(prospect) === 'P1' &&
    !['gmail.com', 'yahoo.fr', 'orange.fr', 'outlook.fr', 'hotmail.fr'].includes(
      (prospect.email.split('@')[1] || '').toLowerCase(),
    )
  ) {
    notes.push('Email sur domaine propre dont le site web renvoie une erreur (surveiller délivrabilité)');
  }
  if (/à confirmer/i.test(prospect.insee_actif || '')) {
    notes.push('Statut INSEE à confirmer');
  }
  if (!(prospect.telephone || '').trim()) {
    notes.push('Téléphone absent');
  }
  if (prospect.id === 'P07') {
    notes.push('Coquille URL dans base : lyanacoiffure.fr vs lynayacoiffure.com');
  }
  if (prospect.id === 'P14') {
    notes.push('Coquille dans angle_accroche (alybeaute.fr au lieu de alynbeaute.fr)');
  }
  if (prospect.id === 'P27') {
    notes.push('Numéro de rue divergent : 166 (OSM) vs 164 (Planity)');
  }
  return notes;
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[;"\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseCliArgs(argv) {
  const getFlag = (name) => {
    const prefix = `--${name}=`;
    const found = argv.find((a) => a.startsWith(prefix));
    return found ? found.slice(prefix.length) : undefined;
  };
  return {
    limit: Number(getFlag('limit') || process.env.OUTREACH_LIMIT || 20),
    senderName: getFlag('sender') || process.env.SENDER_NAME || DEFAULT_SENDER_NAME,
    senderPhone: getFlag('phone') ?? process.env.SENDER_PHONE ?? '',
    baseUrl: (getFlag('base-url') || process.env.DEMO_BASE_URL || DEFAULT_DEMO_BASE_URL).replace(/\/+$/, ''),
    includeNxdomainEmails: argv.includes('--include-nxdomain-emails'),
  };
}

function hasReferenceFiche(slug) {
  const fichesDir = path.resolve(rootDir, 'prospection', 'fiches-prompt-2');
  if (!fs.existsSync(fichesDir)) return false;
  return fs
    .readdirSync(fichesDir)
    .some((file) => file.endsWith(`-${slug}.md`));
}

function run() {
  const opts = parseCliArgs(process.argv.slice(2));
  const prospects = JSON.parse(fs.readFileSync(defaultProspectsPath, 'utf8'));

  const validEmailProspects = prospects.filter((p) => isValidEmailFormat(p.email));
  const excludedNxdomain = [];

  const tierRank = { P1: 1, P2: 2, P3: 3, OTHER: 4 };
  const sorted = [...validEmailProspects].sort((a, b) => {
    const rDiff = tierRank[getPriorityTier(a)] - tierRank[getPriorityTier(b)];
    if (rDiff !== 0) return rDiff;
    const fDiff = Number(hasReferenceFiche(b.slug)) - Number(hasReferenceFiche(a.slug));
    if (fDiff !== 0) return fDiff;
    return a.id.localeCompare(b.id);
  });

  const selected = [];
  for (const prospect of sorted) {
    if (!opts.includeNxdomainEmails && hasEmailOnNxdomain(prospect)) {
      excludedNxdomain.push({
        id: prospect.id,
        nom: prospect.nom,
        email: prospect.email,
        reason: 'Domaine de messagerie identique au domaine marqué NXDOMAIN (risque fort de bounce)',
      });
      continue;
    }
    selected.push(prospect);
    if (selected.length >= opts.limit) break;
  }

  const items = selected.map((prospect) => {
    const slug = (prospect.slug || '').trim();
    if (!slug) {
      throw new Error(`Slug manquant pour ${prospect.id} (${prospect.nom})`);
    }
    const demoUrl = `${opts.baseUrl}/${slug}/`;
    const { modele, subject, body, salutation, usedFallback } = buildEmailContent(
      prospect,
      demoUrl,
      opts.senderName,
      opts.senderPhone,
    );

    const salonConfigPath = path.resolve(rootDir, 'salons', slug, 'config.ts');
    const distIndexPath = path.resolve(rootDir, 'dist', slug, 'index.html');
    const salonConfigExists = fs.existsSync(salonConfigPath);
    const distIndexExists = fs.existsSync(distIndexPath);

    const checks = {
      emailValid: isValidEmailFormat(prospect.email),
      hasStopMention: /\bstop\b/i.test(body),
      hasDemoUrl: body.includes(demoUrl),
      usesForbiddenRootDomain:
        /https?:\/\/(www\.)?magbonde\.site(\/|$)/i.test(body),
      noBracketsRemaining: !/\[[^\]]+\]/.test(subject) && !/\[[^\]]+\]/.test(body),
      salonConfigExists,
      distIndexExists,
    };

    if (!checks.emailValid || !checks.hasStopMention || !checks.hasDemoUrl || checks.usesForbiddenRootDomain || !checks.noBracketsRemaining) {
      throw new Error(
        `Échec garde-fou pour ${prospect.id} (${slug}) : ${JSON.stringify(checks)}`,
      );
    }

    const notes = collectProspectAnomalies(prospect);

    return {
      id: prospect.id,
      slug,
      priorite: getPriorityTier(prospect),
      modele,
      nom: prospect.nom,
      displayName: getDisplayName(prospect),
      ville: prospect.ville,
      code_postal: prospect.code_postal,
      dirigeant: prospect.dirigeant || '',
      salutation,
      usedFallbackGreeting: usedFallback,
      email: prospect.email.trim(),
      telephone: prospect.telephone || '',
      mobile_whatsapp: prospect.mobile_whatsapp || '',
      demoUrl,
      subject,
      body,
      notes,
      checks,
      buildCommand: `SALON=${slug} npm run build`,
    };
  });

  const missingBuilds = items
    .filter((item) => !item.checks.distIndexExists)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      salonConfigExists: item.checks.salonConfigExists,
      expectedDistPath: `dist/${item.slug}/index.html`,
      buildCommand: item.buildCommand,
    }));

  const byPriority = items.reduce((acc, item) => {
    acc[item.priorite] = (acc[item.priorite] || 0) + 1;
    return acc;
  }, {});

  const outputJson = {
    generatedAt: new Date().toISOString(),
    sourceFile: 'prospection/prospects-paris-idf.json',
    demoBaseUrl: opts.baseUrl,
    sender: {
      name: opts.senderName,
      phone: opts.senderPhone || null,
    },
    selectionPolicy: opts.includeNxdomainEmails
      ? 'Priorité P1 > P2 > P3 (y compris domaines e-mail NXDOMAIN)'
      : 'Priorité P1 > P2 > P3 en écartant les domaines e-mail NXDOMAIN (remplacés par les meilleurs P2)',
    summary: {
      totalSourceProspects: prospects.length,
      selectedCount: items.length,
      byPriority,
      distBuiltCount: items.filter((i) => i.checks.distIndexExists).length,
      missingBuildCount: missingBuilds.length,
      fallbackGreetingCount: items.filter((i) => i.usedFallbackGreeting).length,
    },
    excludedHighBounceRisk: excludedNxdomain,
    missingBuilds,
    items,
  };

  fs.writeFileSync(defaultOutJsonPath, JSON.stringify(outputJson, null, 2) + '\n', 'utf8');

  const csvHeaders = [
    'id',
    'priorite',
    'modele',
    'nom',
    'ville',
    'dirigeant',
    'email',
    'telephone',
    'demo_url',
    'subject',
    'body',
    'dist_pret',
    'statut_envoi',
    'notes_audit',
  ];

  const csvRows = [
    csvHeaders.join(';'),
    ...items.map((item) =>
      [
        item.id,
        item.priorite,
        item.modele,
        item.nom,
        item.ville,
        item.dirigeant || 'N/C',
        item.email,
        item.telephone,
        item.demoUrl,
        item.subject,
        item.body,
        item.checks.distIndexExists ? 'OUI' : 'NON',
        'A_PREPARER',
        item.notes.join(' | '),
      ]
        .map(escapeCsvCell)
        .join(';'),
    ),
  ];

  fs.writeFileSync(defaultOutCsvPath, '\uFEFF' + csvRows.join('\r\n') + '\r\n', 'utf8');

  const gasPayload = items.map((item) => ({
    id: item.id,
    slug: item.slug,
    nom: item.displayName,
    email: item.email,
    demoUrl: item.demoUrl,
    subject: item.subject,
    body: item.body,
  }));

  const gasContent = `/**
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

var PROSPECTS_OUTREACH = ${JSON.stringify(gasPayload, null, 2)};

function validateItem_(item) {
  if (!item.email || item.email.indexOf('@') === -1) {
    throw new Error('E-mail invalide pour ' + item.id);
  }
  if (/\\[[^\\]]+\\]/.test(item.subject) || /\\[[^\\]]+\\]/.test(item.body)) {
    throw new Error('Crochet non remplacé détecté pour ' + item.id);
  }
  if (!/\\bstop\\b/i.test(item.body)) {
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
`;

  fs.writeFileSync(defaultOutGasPath, gasContent, 'utf8');

  console.log(`[outreach] ✓ ${items.length} e-mails générés (${JSON.stringify(byPriority)})`);
  console.log(`[outreach]   JSON : prospection/outreach-20.json`);
  console.log(`[outreach]   CSV  : prospection/outreach-20.csv`);
  console.log(`[outreach]   GAS  : prospection/gmail-apps-script.gs`);
  console.log(`[outreach]   Builds dist/<slug>/index.html présents : ${outputJson.summary.distBuiltCount}/${items.length}`);
  if (excludedNxdomain.length > 0) {
    console.log(`[outreach]   Écartés (domaine e-mail NXDOMAIN) : ${excludedNxdomain.map((e) => `${e.id}:${e.email}`).join(', ')}`);
  }
}

run();
