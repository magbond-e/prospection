# Base de Prospection — Salons de Coiffure & Instituts de Beauté (Paris & Île-de-France)

Ce dossier regroupe **45 établissements qualifiés et vérifiés** à Paris et en Île-de-France possédant **tous une adresse e-mail publique vérifiée**, répartis selon leur besoin web réel :

| Segment | Priorité | Nombre | Pourquoi ils convertissent |
| --- | --- | ---: | --- |
| **Site cassé / expiré / SSL invalide / HTTP 500** | **P1 — Critique** | 20 | Ils avaient un site mais celui-ci affiche une erreur ou est expiré : besoin urgent, déjà convaincus de l'utilité d'un site. |
| **Aucun site web propre (Planity / Treatwell / Réseaux uniquement)** | **P2 — Chaud** | 19 | Établissements actifs sans vitrine Google dédiée ni souveraineté sur leur image. |
| **Sous-domaine gratuit (Wix / WixStudio / Square)** | **P3 — Bonus** | 6 | Pas de nom de domaine propre, bannières tierces ou lenteur mobile manifeste. |
| **Total avec e-mail vérifié** | **100 %** | **45** | Dont **9** disposant également d'un mobile (`06`/`07`) exploitable en second canal WhatsApp. |

---

## Méthodologie de vérification (zéro donnée inventée)

Chaque fiche de cette base a subi un contrôle multi-étapes :
1. **Découverte multi-sources** : extraction géolocalisée OpenStreetMap (Paris & Île-de-France, tags `shop=hairdresser` / `shop=beauty`) croisée avec des recherches Google ciblées.
2. **Contrôle technique réel (`curl` + DNS + TLS)** : chaque domaine trouvé a été testé sur **l'apex ET `www.`** afin d'écarter les faux positifs (ex. les salons dont le site fonctionne sur `www.` ont été exclus).
3. **Filtrage des chaînes & fermetures** : exclusion des franchises (Franck Provost, Body Minute, Guinot, etc.) et vérification croisée via l'API officielle **INSEE / Annuaire des Entreprises (`recherche-entreprises.api.gouv.fr`)** pour confirmer l'état administratif actif (`etat_administratif = A`), le **SIRET** et le nom du **dirigeant**.
4. **Exclusion des faux positifs** : plusieurs salons listés sans site dans OpenStreetMap possédaient en réalité un site web actif détecté via Google (*Baïbaé*, *Ô Majorelle*, *Mian Nails*, *La Maison des Soins*, *Beauté Time*, *Eden Bio*, *Rachel Klein*, *Kalinea*, *Évasion Beauté*, *Chez Julie*, etc.) et ont été volontairement retirés.

> **Transparence technique :** L'interface graphique Google Maps n'étant pas pilotable directement dans cette session (débogage distant Chrome désactivé sur le poste et absence de clé Google Maps API), la recherche cartographique et la vérification ont été menées via **OpenStreetMap Overpass**, **Google Search**, les tests réseau HTTP/DNS/SSL et la base officielle **INSEE**.

---

## Contenu du dossier

- [prospects-paris-idf.csv](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/prospects-paris-idf.csv) — Tableur complet prêt à importer dans Excel / Google Sheets / CRM (UTF-8 BOM, séparateur `;`).
- [prospects-paris-idf.json](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/prospects-paris-idf.json) — Format JSON structuré.
- **Découpage par zone géographique (`par-zone/`) :**
  - [01-paris-centre-ouest-sud.md](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/par-zone/01-paris-centre-ouest-sud.md)
  - [02-paris-est-nord.md](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/par-zone/02-paris-est-nord.md)
  - [03-petite-couronne-92-93-94.md](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/par-zone/03-petite-couronne-92-93-94.md)
  - [04-grande-couronne-78-91.md](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/par-zone/04-grande-couronne-78-91.md)
- [templates-emails.md](file:///c:/Users/DELL/Desktop/Mes%20Projets%20Web/prospection-websites/prospection/templates-emails.md) — Séquences d'e-mails personnalisés par segment, relance J+4 et message WhatsApp.
- **`fiches-prompt-2/`** — 10 dossiers prêts à l'emploi pour les meilleurs prospects Paris/92/93, contenant chacun le **mail personnalisé prêt à envoyer** + la **fiche prête à copier dans `prompt-2-personnalisation-salon.md`**.

---

## Plan d'attaque recommandé (workflow avec ce dépôt)

1. Choisissez 5 prospects **P1 (Site cassé)** dans `fiches-prompt-2/` (ex. *Charly Coup'Hair*, *Effiscience*, *John Landot*, *Masan Beauty*, *Samy Coiffure*).
2. Créez la maquette en 1 commande :
   ```bash
   npm run new-salon charly-couphair-paris-9
   ```
   Complétez `salons/charly-couphair-paris-9/config.ts` à partir de sa fiche et lancez :
   ```bash
   SALON=charly-couphair-paris-9 npm run build
   ```
3. Déployez `dist/charly-couphair-paris-9/` (Netlify Drop, Vercel ou Cloudflare Pages) pour obtenir votre `[LIEN_DE_LA_DEMO]`.
4. Envoyez l'e-mail personnalisé depuis votre boîte professionnelle (respectez la mention de désinscription incluse dans chaque modèle, conformément aux usages de prospection B2B en France).
