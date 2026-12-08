# Espace admin : mise en service

L'admin est un **Sanity Studio** en français, dans le dossier `studio/`. Le gérant s'y connecte depuis son téléphone ou un ordinateur, modifie la carte et clique sur **Publier**. Le site se reconstruit tout seul sur Cloudflare Pages en 1 à 2 minutes.

```
Gérant ──Publier──▶ Sanity ──webhook──▶ Cloudflare Pages ──build──▶ site à jour
                                  ▲
GitHub Actions (chaque nuit) ─────┘   (note et nombre d'avis Google)
```

Coût : 0 €. Sanity Free (20 utilisateurs, 10 000 documents), Cloudflare Pages Free (500 builds par mois). L'API Google est gratuite à cet usage (environ 31 appels par mois). Il faut seulement le nom de domaine.

---

## 1. Créer le projet Sanity (10 min)

1. Créer un compte sur [sanity.io](https://www.sanity.io), puis **Create project** sur [sanity.io/manage](https://www.sanity.io/manage). Nom : « Della Stazione ». Dataset : `production`.
2. Copier le **Project ID** affiché.
3. Dans `studio/`, copier `.env.example` en `.env` et y mettre le Project ID.
4. Dans un terminal :

```bash
cd studio
npm install
npx sanity login          # se connecter avec le même compte
npm run import-carte      # envoie les 38 pizzas, desserts, boissons, horaires, offres, avis et photos
npm run deploy            # met l'admin en ligne : https://della-stazione.sanity.studio
```

L'import peut être relancé sans risque : il ne crée pas de doublons et n'écrase rien de ce qui a été modifié dans l'admin.

5. **Inviter le gérant** : sanity.io/manage → projet → **Members** → **Invite**, rôle **Editor**. Il reçoit un e-mail et se connecte avec Google ou son e-mail.

## 2. Mettre le site sur Cloudflare Pages (15 min)

1. Mettre le dossier du site sur GitHub, dans un dépôt privé.
2. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → choisir le dépôt.
3. Réglages du build :
   - Build command : `npm run build`
   - Build output directory : `out`
   - Variables d'environnement :
     - `SANITY_PROJECT_ID` = le Project ID
     - `SANITY_DATASET` = `production`
     - `NODE_VERSION` = `22`
4. Lancer le premier déploiement. Dans le journal du build, la ligne `[admin] Contenu récupéré : 38 pizzas…` confirme que le site lit bien l'admin.
5. **Custom domains** → ajouter le nom de domaine (acheté chez OVH, voir le budget).

## 3. Publier dans l'admin met le site à jour (5 min)

1. Cloudflare Pages → projet → **Settings** → **Builds** → **Deploy hooks** → **Add** (nom : `Sanity`, branche : `main`). Copier l'adresse.
2. sanity.io/manage → projet → **API** → **Webhooks** → **Create webhook** :
   - URL : l'adresse du deploy hook
   - Dataset : `production`
   - Trigger on : Create, Update, Delete
   - Filter : `_type in ["pizza", "dessert", "boisson", "infos", "offres", "horaires", "avis"]`
   - HTTP method : `POST`. Laisser « Trigger webhook when drafts are modified » décoché.

Désormais, chaque clic sur **Publier** reconstruit le site.

## 4. Avis Google à jour automatiquement (facultatif, 15 min)

Sans cette étape, la note et le nombre d'avis sont ceux saisis dans l'admin (rubrique Avis Google).

1. [console.cloud.google.com](https://console.cloud.google.com) → créer un projet → activer **Places API (New)**.
2. **Identifiants** → **Créer une clé API** → la restreindre à « Places API (New) ». Google demande un compte de facturation (carte bancaire). L'usage ici reste dans la gratuité : 1 000 appels gratuits par mois pour ces données, contre environ 31 utilisés.
3. Par sécurité : **Quotas** de Places API (New) → limiter à 20 requêtes par jour. Il ne peut alors rien y avoir à payer.
4. Cloudflare Pages → variables : ajouter `GOOGLE_PLACES_API_KEY`. Au build suivant, le journal affiche `GOOGLE_PLACE_ID=…` : ajouter aussi cette variable.
5. GitHub → dépôt → **Settings** → **Secrets and variables** → **Actions** → nouveau secret `CLOUDFLARE_DEPLOY_HOOK` = l'adresse du deploy hook. Le fichier `.github/workflows/mise-a-jour-quotidienne.yml` relance alors le site chaque nuit, ce qui actualise la note.

Si Google ne répond pas, le build continue avec la note de l'admin : le site n'est jamais bloqué par Google.

---

## Comment c'est construit

| Élément | Où |
|---|---|
| Formulaires de l'admin | `studio/schemas/` (pizza, dessert, boisson, infos, offres, horaires, avis) |
| Écran d'accueil de l'admin | `studio/tools/Accueil.tsx` |
| Menu de gauche de l'admin | `studio/structure.ts` |
| Import initial | `studio/scripts/importer-carte.ts` + `studio/seed/` |
| Récupération au build | `scripts/sanity-pull.mjs` (lancé par `npm run build`) → `src/data/cms.generated.json` + `public/cms/` |
| Fusion admin / carte d'origine | `src/data/content.ts` |
| Carte d'origine (secours) | `src/data/carte-initiale.ts`, `src/data/defaults.ts` |

Points de sécurité :

- **Sanity configuré mais injoignable :** le build échoue volontairement, et la version en ligne reste en place.
- **Aucune pizza publiée :** le site garde la carte d'origine plutôt que d'afficher une carte vide.
- **Une pizza sans photo :** elle reprend sa photo d'origine, ou une photo d'illustration.
- **Le site ne dépend pas de Sanity à l'affichage :** les photos sont copiées dans le site au moment du build.
- **Sans `SANITY_PROJECT_ID` :** le site se construit comme avant, avec la carte d'origine.

Pour modifier l'admin en local : `cd studio && npm run dev` (http://localhost:3333).
