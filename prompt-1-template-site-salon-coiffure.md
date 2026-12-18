# PROMPT 1 — Créer le template de site one-page pour salons de coiffure

> À donner une seule fois à Gemini (Anti-Gravity). Il construit le template générique.
> Ensuite, pour chaque salon, on utilise le Prompt 2 (personnalisation).

---

## Rôle

Tu es un développeur front-end senior et directeur artistique, spécialisé dans les sites vitrines premium pour commerces de proximité en France.

## Objectif

Construire un **template de site one-page pour salons de coiffure en France**, très qualitatif, avec un vrai motion design, que je pourrai ensuite personnaliser pour des dizaines de salons **en ne créant qu'un dossier de configuration + des images par salon**, sans jamais toucher au code des composants.

Contexte d'usage : j'enverrai par mail une démo déjà prête à des salons qui n'ont pas de site web. Le site doit donc faire une très forte première impression en moins de 5 secondes, **surtout sur mobile** (la plupart des coiffeurs ouvriront le mail depuis leur téléphone). Il doit être beau, simple, rapide et crédible.

---

## 1. Stack et contraintes techniques

- Vite + React + TypeScript + Tailwind CSS + Framer Motion (ou GSAP + ScrollTrigger si c'est plus adapté pour certains effets) + Lenis pour le défilement fluide.
- Build **100 % statique** (dossier de sortie déployable tel quel sur Vercel, Netlify ou Cloudflare Pages). Aucun backend, aucune clé API obligatoire. Utilise `base: "./"` pour que le site fonctionne sur n'importe quel sous-domaine ou dossier.
- **Architecture multi-salons dans un seul dépôt** :
  - `/salons/<slug>/config.ts` : toutes les données du salon.
  - `/salons/<slug>/images/` : les images du salon.
  - Le salon à construire est choisi par une variable d'environnement : `SALON=<slug> npm run build` → sortie dans `dist/<slug>/`.
  - `npm run dev` accepte aussi `SALON=<slug>`.
  - Fournis une commande `npm run new-salon <slug>` qui copie `/salons/_exemple/` vers `/salons/<slug>/`.
- **Zéro valeur en dur dans les composants** : textes, couleurs, horaires, prestations, liens, tout vient de la config du salon.
- Mobile-first, responsive de 360 px à 1920 px.
- Performance : Lighthouse ≥ 90 (performance, accessibilité, SEO, bonnes pratiques). Images en WebP, lazy loading, polices avec `display=swap`, pas de librairie lourde inutile.
- Accessibilité : contrastes AA, focus visibles, textes alternatifs, navigation clavier, et respect de `prefers-reduced-motion` (animations réduites ou supprimées).
- Code propre, composants séparés par section dans `src/components/sections/`, commentaires en français.

## 2. Fichier de configuration (structure à respecter)

Chaque `salons/<slug>/config.ts` exporte un objet typé (TypeScript) avec au minimum :

```ts
identity: { name, tagline, description, logoText, logoImage? }
contact: {
  phone, whatsapp,            // whatsapp au format international sans "+", ex. 33612345678
  email?,
  address: { street, postalCode, city },
  mapsQuery,                  // texte utilisé pour la carte et l'itinéraire
  instagram?, facebook?, tiktok?
}
hours: [{ day, open, close, closed?, note? }]    // 7 entrées, lundi à dimanche
services: [{ category, items: [{ name, description?, price?, duration? }] }]
team: [{ name, role, photo?, bio? }]
gallery: [chemins d'images]
beforeAfter?: [{ before, after, label? }]
reviews: [{ author, text, rating, source? }]     // peut être vide
faq: [{ q, a }]
theme: { preset: "noir-or" | "nude-beige" | "sauge" | "rose-poudre" | "bleu-nuit", headingFont?, bodyFont? }
booking: {
  mode: "whatsapp" | "email" | "external",
  externalUrl?,               // Planity, Booksy, Treatwell…
  formEndpoint?,              // Formspree / Web3Forms
  slotDurationMin, leadTimeHours, daysAhead
}
seo: { title, description, city, ogImage?, noindex }   // noindex = true par défaut pour les démos
legal: { companyName, legalForm?, siret?, publisherName?, address?, hostName? }
sections: { team, gallery, beforeAfter, reviews, faq }  // booléens d'affichage
```

**Règle clé** : toute section dont les données sont vides ou absentes **disparaît proprement**. On ne voit jamais de section vide, de "Lorem ipsum" ni de placeholder cassé. Le prix, la durée, la photo d'un membre de l'équipe, etc. sont facultatifs : l'interface s'adapte.

## 3. Sections de la page (dans cet ordre)

1. **Header** sticky et translucide : nom/logo, liens d'ancre, bouton « Prendre rendez-vous ». Sur mobile : menu plein écran animé.
2. **Hero plein écran** : titre très grand avec animation d'apparition par mots ou par lignes, sous-titre, deux boutons (Réserver / WhatsApp), image ou vidéo de fond avec overlay, indicateur de scroll. Badge **« Ouvert maintenant » / « Fermé · rouvre à 9h »** calculé en temps réel d'après les horaires (fuseau Europe/Paris).
3. **Bandeau défilant** (marquee) : prestations phares ou ville du salon.
4. **À propos** : texte + image avec léger parallax. Compteurs animés (années d'expérience, clients, etc.) **uniquement si les chiffres sont fournis dans la config**.
5. **Prestations & tarifs** : onglets par catégorie, liste élégante avec prix alignés, bouton « Réserver » qui présélectionne la prestation dans le formulaire de réservation.
6. **Galerie** : grille type masonry, lightbox, effets au survol. Slider **avant/après** si les données existent.
7. **Équipe** (si fournie).
8. **Avis** (si fournis) : étoiles, carrousel fluide.
9. **Réservation** (section phare) : voir le point 4.
10. **Infos pratiques** : horaires (jour actuel mis en évidence), adresse, bouton « Itinéraire » (Google Maps / Apple Plans), carte intégrée **sans clé API** via une iframe du type `https://www.google.com/maps?q=<mapsQuery>&output=embed`, téléphone cliquable.
11. **FAQ** en accordéon (si fournie).
12. **Footer** : mentions légales et politique de confidentialité (pages ou modales générées à partir de `legal`), réseaux sociaux, mention « Site réalisé par … » configurable.
13. **Barre d'actions flottante sur mobile** (Appeler · WhatsApp · Réserver), toujours visible. Sur desktop : bouton WhatsApp flottant discret.

## 4. Système de réservation (v1 sans backend, mais crédible)

Un composant « stepper » animé en 4 étapes :

1. **Prestation(s)** : sélection multiple, total prix et durée mis à jour en direct.
2. **Coiffeur·se** : choix d'un membre de l'équipe ou « Peu importe » (étape ignorée si pas d'équipe).
3. **Date et créneau** : calendrier sur `daysAhead` jours, jours fermés désactivés, créneaux générés à partir des horaires, de `slotDurationMin` et de `leadTimeHours`.
4. **Coordonnées** : nom, téléphone, email (optionnel), message (optionnel), puis récapitulatif.

À la validation, selon `booking.mode` :
- `whatsapp` : ouvre `https://wa.me/<numéro>?text=<message pré-rempli en français avec le récapitulatif>`.
- `email` : envoie via `formEndpoint` (Formspree / Web3Forms) ou, à défaut, ouvre un `mailto:` pré-rempli.
- `external` : redirige vers `externalUrl`.

Dans l'interface, écris clairement « **Demande de rendez-vous** — le salon vous confirme rapidement » : on ne promet **pas** de disponibilité en temps réel. Prévois dans le code un fichier `bookingService.ts` avec une interface claire pour brancher plus tard un vrai backend (Supabase) sans réécrire l'UI.

## 5. Direction artistique et motion design

- Esthétique **éditoriale premium**, luxe accessible : beaucoup d'espace, hiérarchie typographique forte, détails fins (filets, petites capitales, numérotation des sections).
- Typographies : un serif élégant pour les titres (Playfair Display, Cormorant Garamond ou Fraunces) + un sans-serif propre pour le texte (Inter ou DM Sans), modifiables via la config.
- **5 presets de thème** via variables CSS, avec palette complète (fond, surface, texte, accent, texte sur accent) et contrastes validés :
  - `noir-or` : noir profond et or doux (barbier, haut de gamme)
  - `nude-beige` : beige chaud, crème et brun
  - `sauge` : vert sauge, blanc cassé, touches cuivrées
  - `rose-poudre` : rose poudré, blanc, anthracite
  - `bleu-nuit` : bleu nuit et ivoire
- **Motion** : apparitions au scroll (fondu + translation + masque de texte), parallax subtil, boutons magnétiques au survol, curseur personnalisé discret sur desktop (désactivé sur tactile), effet « stagger » sur les listes, compteurs animés, micro-interactions sur les cartes de prestations, loader d'entrée court (< 1,2 s) avec le nom du salon.
- Durées de 0,4 à 0,9 s, easing doux (`cubic-bezier(0.22, 1, 0.36, 1)`). Aucune animation gratuite qui ralentit : 60 fps sur un téléphone milieu de gamme.
- **Éviter le look « template générique »** : compositions asymétriques, images qui se superposent, grands titres qui débordent, rythme visuel varié d'une section à l'autre.

## 6. SEO local et technique

- `lang="fr"`, balises title et description depuis la config, Open Graph, favicon généré à partir du nom.
- **JSON-LD schema.org `HairSalon`** généré automatiquement (nom, adresse, téléphone, horaires, fourchette de prix, réseaux).
- `robots.txt` avec `noindex` tant que `seo.noindex` vaut `true` (c'est le cas par défaut : ce sont des démos).
- Aucun cookie ni traceur par défaut, donc pas de bannière de consentement. Si un outil de mesure d'audience est ajouté plus tard, prévoir un réglage dans la config.

## 7. Contenus par défaut

- Crée `/salons/_exemple/` avec un salon fictif crédible (par exemple « Atelier Maison Lumière », Lyon) pour la démo, avec des images placeholders de qualité (URLs libres de droits modifiables dans la config, ou fichiers locaux).
- Textes en français naturel, chaleureux, sans clichés creux ni fautes.
- **Interdiction d'inventer** des avis, notes, récompenses, chiffres, certifications ou prix. Ces éléments n'apparaissent que s'ils sont dans la config.

## 8. Livrables et méthode

- Avant de coder, donne-moi en quelques lignes ton plan d'architecture, puis construis le projet complet.
- Le projet doit se lancer avec `npm install && npm run dev` et se construire avec `SALON=_exemple npm run build`.
- Un `README.md` en français : structure du projet, comment créer un salon, liste complète des champs de config, comment changer de thème, comment déployer `dist/<slug>/`.
- Avant de terminer, vérifie : build sans erreur ni warning, aucun texte codé en dur dans les composants, rendu correct à 360 / 768 / 1440 px, parcours de réservation testé de bout en bout, section masquée quand les données sont vides.
