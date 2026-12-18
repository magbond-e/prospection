# PROMPT 2 — Personnaliser le site pour un salon précis

> À réutiliser pour chaque salon, dans le projet où le template (Prompt 1) existe déjà.
> Remplace la fiche en bas par les infos du salon (copiées depuis sa fiche Google Maps, son Instagram, etc.), joins les photos si tu en as, et envoie.

---

## Consigne

Le template de site pour salons de coiffure est déjà construit dans ce projet. Crée la version personnalisée pour le salon décrit dans la **fiche salon** ci-dessous.

### Règles strictes

1. **Ne modifie pas le code des composants.** Tu crées uniquement le dossier `salons/<slug>/` avec :
   - `config.ts` complet et valide ;
   - `images/` avec les photos fournies (sinon, utilise des images libres de droits de qualité, cohérentes avec l'ambiance du salon).
   Le `<slug>` est le nom du salon en minuscules, sans accents, séparé par des tirets, suivi de la ville (ex. `salon-clara-lyon`).
2. **N'invente rien.** Pas d'avis, de note, de prix, de récompense, d'année de création, de nom d'employé ni de prestation qui ne figurent pas dans la fiche. Si une information manque : laisse le champ vide pour que la section se masque, ou utilise « Sur demande » pour un prix absent.
3. **Avis** : n'utilise que ceux que je colle dans la fiche, recopiés mot pour mot, avec la source indiquée (par exemple « Avis Google »).
4. **Choisis le preset de thème** le plus adapté à l'ambiance décrite (barbier, coiffure femme, coiffure afro, mixte, haut de gamme, familial…) et justifie ce choix en une phrase.
5. **Rédige** le slogan, la description « À propos » et l'introduction en français naturel et chaleureux, à partir des seules informations de la fiche. Ton adapté au salon (chic, décontracté, familial…). Pas de superlatifs creux du type « le meilleur salon de la ville ».
6. Génère les textes SEO (title, description) avec le nom du salon et la ville. Garde `seo.noindex: true`.
7. **Mode de réservation** : utilise `whatsapp` si un numéro WhatsApp est fourni, sinon `email` s'il y a une adresse, sinon `whatsapp` avec le numéro de téléphone mobile s'il est en 06/07. Si le salon utilise déjà Planity, Booksy ou Treatwell et que le lien est fourni, utilise `external`.
8. Renseigne la section `legal` avec ce qui est fourni et laisse le reste vide. N'invente jamais de SIRET ni de raison sociale.

### À la fin, vérifie et livre

- `SALON=<slug> npm run build` passe sans erreur, et le rendu est correct en 360 / 768 / 1440 px.
- Rends-moi :
  1. le **slug** et le chemin du dossier de sortie (`dist/<slug>/`) ;
  2. la **liste des informations manquantes** ou à confirmer avec le salon ;
  3. un **mail de prospection** prêt à envoyer, en français, avec un objet accrocheur et un corps de 4 à 6 lignes maximum : personnalisé (nom du salon, une observation concrète tirée de la fiche), qui présente la démo avec `[LIEN_DE_LA_DEMO]` comme emplacement du lien, précise qu'il s'agit d'une maquette gratuite, propose un échange rapide, et se termine par une phrase simple pour ne plus être contacté. Ton humain, pas de jargon, pas de promesses exagérées.

---

## FICHE SALON (à remplir pour chaque salon)

**Nom du salon :**
**Ville :**
**Adresse complète :**
**Téléphone :**
**WhatsApp (si différent) :**
**Email :**
**Instagram / Facebook / TikTok :**
**Lien Planity / Booksy / Treatwell (si existant) :**

**Horaires d'ouverture :**
- Lundi :
- Mardi :
- Mercredi :
- Jeudi :
- Vendredi :
- Samedi :
- Dimanche :

**Prestations et prix (tels qu'affichés, sinon laisser vide) :**
-

**Équipe (prénoms et rôles, si connus) :**
-

**Ambiance / style du salon** (ex. barbier moderne, coiffure afro, salon familial, chic et épuré…) :

**Points forts mentionnés par le salon ou par ses clients :**
-

**Avis clients à reprendre (copier-coller exact, avec la source) :**
1.
2.
3.

**Photos fournies :** (liste des fichiers, ou « aucune »)

**Informations légales (si connues) :** raison sociale, SIRET, responsable de publication

**Remarques particulières :**
