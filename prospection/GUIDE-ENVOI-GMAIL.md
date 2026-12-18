# Guide d'envoi Gmail (Google Apps Script — 0 Google Cloud / 0 OAuth manuel)

Ce guide explique comment importer les **20 e-mails personnalisés** générés par `npm run outreach` directement dans **Gmail > Brouillons** (ou activer un envoi espacé optionnel).

## Pré-requis

Avant d'envoyer les e-mails, assurez-vous que les 20 maquettes sont déployées sur Vercel (`https://demo.magbonde.site/<slug>/`).

```powershell
# 1. Construire tous les salons dans dist/<slug>/ + dist/index.html
npm run build:all

# 2. Générer outreach-20.json, outreach-20.csv et gmail-apps-script.gs
npm run outreach
```

> Si vous souhaitez ajouter votre numéro de téléphone dans la signature :
> `$env:SENDER_PHONE="06 12 34 56 78"; npm run outreach`

---

## Procédure en 3 étapes (Google Apps Script)

### Étape 1 — Coller le script sur `script.google.com`
1. Ouvrez [https://script.google.com](https://script.google.com) avec le compte Gmail expéditeur.
2. Cliquez sur **Nouveau projet**.
3. Supprimez le contenu par défaut (`function myFunction() {}`) et collez **tout le contenu** du fichier `prospection/gmail-apps-script.gs`.
4. Enregistrez (`Ctrl + S`).

### Étape 2 — Lancer la création des 20 brouillons
1. Dans le menu déroulant en haut (à côté de *Déboguer*), sélectionnez **`creerBrouillonsGmail`**.
2. Cliquez sur **Exécuter**.
3. Lors du premier lancement : cliquez sur **Vérifier les autorisations** → choisissez votre compte Google → **Paramètres avancés** → **Accéder à Projet sans titre (non sécurisé)** → **Autoriser**.

> *Mode test conseillé avant le vrai batch :* mettez votre propre adresse e-mail dans `TEST_RECIPIENT_OVERRIDE` (ligne 15) pour recevoir un brouillon test, puis videz la variable (`''`) pour les 20 vrais prospects.

### Étape 3 — Vérifier dans Gmail
1. Ouvrez Gmail → dossier **Brouillons**.
2. Vérifiez quelques messages au hasard :
   - Objet et prénom personnalisés (ou fallback `"Bonjour l'équipe de ..."`).
   - URL exacte `https://demo.magbonde.site/<slug>/` cliquable et fonctionnelle dans le navigateur.
   - Présence de la mention `« Stop »` en bas de chaque message.
3. Envoyez manuellement depuis **Brouillons**, ou passez `ALLOW_AUTO_SEND = true` et exécutez `envoyerAvecPlafond()` (plafond 10 e-mails/exécution, pause de 20 s entre chaque envoi).
