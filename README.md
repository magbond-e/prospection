# Template Vitrine — Salons de Coiffure

Template one-page éditorial et mobile-first conçu pour présenter et générer rapidement des sites de démonstration (ou de production) pour des salons de coiffure en France, à partir d'un seul dépôt.

Chaque salon possède uniquement son propre dossier `/salons/<slug>/` (`config.ts` + `images/`) sans jamais modifier le code des composants.

---

## Stack technique

- **Vite + React 19 + TypeScript** (build 100 % statique avec `base: "./"`)
- **Tailwind CSS** piloté par variables CSS (5 thèmes contrastés AA)
- **Framer Motion** (révélations éditoriales, onglets animés, stepper de réservation, respect de `prefers-reduced-motion`)
- **Lenis** (défilement fluide desktop/mobile, désactivé automatiquement si `prefers-reduced-motion`)
- **Lucide React** (icônes vectorielles légères)

---

## Structure du projet

```text
.
├── index.html
├── package.json
├── vite.config.ts              # Lit SALON=<slug>, injecte SEO/JSON-LD/robots.txt et sort dans dist/<slug>/
├── scripts/
│   ├── new-salon.mjs           # Copie salons/_exemple/ vers salons/<slug>/
│   └── verify-salon.mjs        # Vérifie la présence de salons/<slug>/config.ts avant build
├── salons/
│   └── _exemple/               # Salon de démonstration (« Atelier Maison Lumière », Lyon)
│       ├── config.ts
│       └── images/
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── config/
    │   ├── defaultLabels.ts    # Tous les textes d'interface centralisés et surchargeables
    │   └── themes.ts           # Les 5 palettes CSS + polices Google Fonts
    ├── context/
    │   └── SalonContext.tsx    # État global (thème, Lenis, présélection de prestations, sections visibles)
    ├── services/
    │   └── bookingService.ts   # Adaptateur de réservation (WhatsApp / email / lien externe ; prêt pour Supabase)
    ├── types/
    │   └── salon.ts            # Typage TypeScript complet de SalonConfig
    ├── utils/
    │   ├── format.ts           # Prix, durées, liens Maps/WhatsApp/téléphone
    │   └── hours.ts            # Calcul temps réel Europe/Paris et génération des créneaux
    └── components/
        ├── motion/
        │   └── MotionPrimitives.tsx
        └── sections/
            ├── Header.tsx
            ├── HeroSection.tsx
            ├── MarqueeSection.tsx
            ├── AboutSection.tsx
            ├── ServicesSection.tsx
            ├── GallerySection.tsx
            ├── TeamSection.tsx
            ├── ReviewsSection.tsx
            ├── BookingSection.tsx
            ├── InfoSection.tsx
            ├── FaqSection.tsx
            ├── Footer.tsx
            └── FloatingActions.tsx
```

---

## Démarrage rapide

```bash
npm install
npm run dev
```

Par défaut (si `SALON` n'est pas défini), la variable vaut `_exemple`.

### Prévisualiser un salon précis

- **macOS / Linux / Git Bash :**
  ```bash
  SALON=mon-salon-lyon npm run dev
  ```
- **Windows PowerShell :**
  ```powershell
  $env:SALON="mon-salon-lyon"; npm run dev
  ```
- **Windows CMD :**
  ```cmd
  set SALON=mon-salon-lyon && npm run dev
  ```

---

## Créer un nouveau salon

1. Lancez la commande de génération :
   ```bash
   npm run new-salon salon-clara-lyon
   ```
   Cela copie `salons/_exemple/` vers `salons/salon-clara-lyon/`.
2. Remplacez les images dans `salons/salon-clara-lyon/images/` (format `.webp` recommandé).
3. Éditez `salons/salon-clara-lyon/config.ts` avec les données réelles du salon.
4. Testez en local puis générez le build statique :
   ```bash
   SALON=salon-clara-lyon npm run build
   ```
   Les fichiers statiques prêts à déployer sont générés dans `dist/salon-clara-lyon/`.

---

## Référence complète de `config.ts`

### `identity`
| Champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `name` | `string` | Oui | Nom complet du salon |
| `tagline` | `string` | Oui | Accroche courte affichée sous le titre principal et dans le footer |
| `description` | `string` | Oui | Paragraphe principal de présentation (« À propos ») |
| `logoText` | `string` | Oui | Texte affiché dans le header et utilisé pour générer les initiales du favicon |
| `logoImage` | `string` | Non | Logo image optionnel dans le header |

### `contact`
| Champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `phone` | `string` | Oui | Téléphone affichable et cliquable (`tel:`) |
| `whatsapp` | `string` | Oui (ou `""`) | Numéro international sans `+`, ex. `33612345678`. Laisser vide masque les boutons WhatsApp |
| `email` | `string` | Non | Adresse email affichée et utilisée en secours pour `booking.mode: "email"` |
| `address` | `{ street, postalCode, city }` | Oui | Adresse postale du salon |
| `mapsQuery` | `string` | Oui | Requête utilisée pour la carte intégrée sans clé API et les liens Google Maps / Apple Plans |
| `instagram`, `facebook`, `tiktok` | `string` | Non | URLs complètes des réseaux sociaux (masquées si absentes) |

### `hours`
Tableau de 7 objets (lundi à dimanche) :
- `day`: `"Lundi"`, `"Mardi"`, etc.
- `open`: `"09:00"` (format `HH:MM`)
- `close`: `"19:00"`
- `breakStart`, `breakEnd` *(optionnels)* : coupure méridienne (ex. `"12:30"` / `"14:00"`)
- `closed` *(optionnel)* : `true` si fermé ce jour-là
- `note` *(optionnel)* : précision affichée sous l'horaire (ex. `"Sans rendez-vous"`)

Le badge temps réel du Hero (« Ouvert maintenant » / « Fermé · rouvre à… ») et la mise en évidence du jour actuel utilisent le fuseau horaire **`Europe/Paris`**.

### `services`
Tableau de catégories `{ category, items }`, où chaque `item` contient :
- `name`: nom de la prestation
- `description` *(optionnel)* : détail court
- `price` *(optionnel)* : nombre (`48`) ou texte (`"À partir de 65 €"`, `"Sur demande"`). Masqué si absent.
- `duration` *(optionnel)* : durée en minutes (`60`) ou texte (`"1h15"`). Masqué si absent.

### `team`, `gallery`, `beforeAfter`, `reviews`, `faq`
- `team`: `[{ name, role, photo?, bio? }]` — Si `photo` est absent, un monogramme typographique est affiché. Si le tableau est vide ou `sections.team = false`, la section et l'étape 2 de réservation sont automatiquement masquées.
- `gallery`: chemins/imports d'images ou objets `{ src, alt?, caption? }`.
- `beforeAfter` *(optionnel)* : `[{ before, after, label? }]` — Active le comparateur interactif avant/après.
- `reviews`: `[{ author, text, rating, source? }]` — Carrousel d'avis (masqué si vide).
- `faq`: `[{ q, a }]` — Accordéon FAQ (masqué si vide).

### `theme`
- `preset`: `"noir-or"` | `"nude-beige"` | `"sauge"` | `"rose-poudre"` | `"bleu-nuit"`
- `headingFont` *(optionnel)* : ex. `"Cormorant Garamond"`, `"Playfair Display"`, `"Fraunces"`
- `bodyFont` *(optionnel)* : ex. `"DM Sans"`, `"Inter"`

### `booking`
- `mode`: `"whatsapp"` | `"email"` | `"external"`
- `externalUrl` *(optionnel)* : URL Planity / Booksy / Treatwell (mode `"external"`)
- `formEndpoint` *(optionnel)* : endpoint Formspree / Web3Forms (mode `"email"`). Sans endpoint, ouvre `mailto:` pré-rempli.
- `slotDurationMin`: pas des créneaux proposés (ex. `30`)
- `leadTimeHours`: délai minimum avant le prochain créneau proposable (ex. `2`)
- `daysAhead`: nombre de jours affichés dans le calendrier (ex. `14`)

> Pour brancher un vrai backend plus tard (ex. Supabase), implémentez `BookingAdapter` et appelez `setBookingAdapter(...)` dans `src/main.tsx` sans toucher aux composants.

### `seo`
- `title`, `description`, `city`
- `ogImage` *(optionnel)* : image Open Graph
- `noindex`: `true` par défaut pour les démos (injecte `<meta name="robots" content="noindex, nofollow">` et `Disallow: /` dans `robots.txt`)
- `priceRange` *(optionnel)* : `"€"`, `"€€"`, `"€€€"` pour le JSON-LD `HairSalon`

### `legal`
- `companyName`, `legalForm?`, `siret?`, `publisherName?`, `address?`, `hostName?`
- Alimente les modales **Mentions légales** et **Politique de confidentialité** dans le footer. Les champs vides sont ignorés proprement.

### `sections`
- `{ team: boolean, gallery: boolean, beforeAfter: boolean, reviews: boolean, faq: boolean }`
- Toute section désactivée ou dont les données sont vides disparaît proprement de la page et du menu de navigation, et la numérotation éditoriale (`01`, `02`…) se recalcule automatiquement.

### Champs optionnels avancés
- `hero`: `{ eyebrow?, title?, subtitle?, image?, imageAlt?, video?, primaryCtaLabel?, secondaryCtaLabel? }`
- `about`: `{ eyebrow?, heading?, paragraphs?, image?, imageAlt?, stats?: [{ value, prefix?, suffix?, label }] }` (les compteurs ne s'affichent que si `stats` est renseigné)
- `marquee`: `string[]` (sinon dérivé automatiquement des prestations et de la ville)
- `footer`: `{ creditText?, creditUrl? }`
- `analytics`: `{ enabled: boolean, provider?, scriptUrl?, domain?, websiteId? }` (désactivé par défaut — zéro cookie ni traceur)
- `labels`: permet de surcharger n'importe quel libellé de l'interface (voir `src/config/defaultLabels.ts`).

---

## Changer de thème

Dans `salons/<slug>/config.ts`, modifiez simplement `theme.preset` :

- **`noir-or`** : noir profond et or doux (barbier, studio haut de gamme)
- **`nude-beige`** : beige chaud, crème et brun expresso (éditorial lumineux)
- **`sauge`** : vert sauge, blanc cassé, touches cuivrées (végétal, naturel)
- **`rose-poudre`** : rose poudré, blanc et anthracite (doux, féminin)
- **`bleu-nuit`** : bleu nuit et ivoire doré (soir, élégance contemporaine)

---

## Déployer `dist/<slug>/`

Le dossier généré dans `dist/<slug>/` est 100 % statique et autonome (`base: "./"`). Il fonctionne aussi bien à la racine d'un domaine que dans un sous-dossier.

- **Vercel (multi-salons automatique via Git)** : `npm run build` (sans `SALON`) ou `npm run build:all` compile automatiquement tous les dossiers `salons/<slug>/` dans `dist/<slug>/` et génère un portail racine `dist/index.html` (`noindex`). Le fichier `vercel.json` active `trailingSlash: true` pour garantir le bon chargement des assets relatifs sur `https://<domaine>/<slug>/`.
- **Vercel (un seul salon client)** : `SALON=<slug> npm run build` puis `npx vercel dist/<slug> --prod`
- **Netlify** : glisser-déposer `dist/<slug>/` sur Netlify Drop ou `npx netlify deploy --prod --dir=dist/<slug>`
- **Cloudflare Pages** : `npx wrangler pages deploy dist/<slug>`
- **Hébergement mutualisé (FTP/SFTP)** : copier directement le contenu de `dist/<slug>/` dans le dossier cible.

> N'oubliez pas de passer `seo.noindex` à `false` dans `config.ts` avant de reconstruire pour la mise en production finale d'un client.

---

## Campagne d'outreach automatisée (20 prospects)

```bash
npm run outreach
```

Lit `prospection/prospects-paris-idf.json` et génère `prospection/outreach-20.json`, `prospection/outreach-20.csv` et `prospection/gmail-apps-script.gs` (prêt à coller dans `script.google.com`). Options via variables d'environnement : `SENDER_NAME="Ulrich"`, `SENDER_PHONE="06..."`, `DEMO_BASE_URL="https://demo.magbonde.site"`.

