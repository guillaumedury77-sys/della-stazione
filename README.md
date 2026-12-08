# Pizzeria Della Stazione : site vitrine

Site vitrine de la Pizzeria Della Stazione, 37 rue de la Rotonde, 13001 Marseille.
Next.js 16 (App Router), TypeScript, export 100 % statique. Aucune base de données, aucun service payant.

## Lancer le projet

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # génère le site statique dans out/
```

## Mettre en ligne

**Cloudflare Pages (recommandé, gratuit, usage commercial autorisé)** : voir `ADMIN.md`, qui détaille aussi la mise en service de l'espace admin.
**Autre hébergeur** : `npm run build`, puis envoyer le contenu du dossier `out/`.

Avant la mise en ligne, remplacer `url` dans `src/data/site.ts` par le vrai nom de domaine (SEO, sitemap, partage).

## Où modifier quoi

**Le contenu (pizzas, prix, photos, desserts, boissons, formules, bandeau, horaires, téléphone, adresse, avis) se modifie dans l'espace admin** (`studio/`, mise en service dans `ADMIN.md`). Sans admin branché, le site affiche la carte d'origine (`src/data/carte-initiale.ts`).

| Je veux changer…                         | Où                               |
| ---------------------------------------- | -------------------------------- |
| Le contenu de la carte, les horaires, les offres | L'admin (della-stazione.sanity.studio) |
| Couleurs, typographie, mise en page      | `src/app/globals.css` (variables en haut) |
| Nom de domaine, liens Google, coordonnées GPS | `src/data/site.ts`          |
| Mentions légales                         | `src/app/mentions-legales/page.tsx` |

Tout le site se recalcule au build : la carte, une page par pizza, les badges, les données Google (schema.org), le sitemap.

## Structure

```
src/
  app/
    page.tsx                 Accueil : hero photo, spécialités Stazione, carte, formules, la maison, horaires et accès
    pizzas/[slug]/page.tsx   Une page par pizza (générée au build, bonne pour le référencement)
    mentions-legales/        Mentions légales (champs à compléter surlignés)
    layout.tsx               Bandeau promo, en-tête, pied de page, barre d'actions mobile, SEO global
    sitemap.ts, robots.ts    Référencement
    globals.css              Tous les styles (variables de la charte en haut)
  components/
    MenuExplorer.tsx         Carte : onglets collants par famille, filtre végétarien (client)
    PizzaCard.tsx            Carte photo d'une pizza (badges, prix, lien vers sa page)
    Photo.tsx                Image responsive (srcset 2x, chargement différé)
    Hours.tsx                Horaires + statut ouvert/fermé à l'heure de Marseille (client)
    Header, Footer, Logo, MobileBar, Icons
  data/
    content.ts               Contenu effectif : admin (cms.generated.json) ou carte d'origine
    content-types.ts         Forme commune du contenu
    carte-initiale.ts        Carte d'origine (carte papier), contenu de secours
    defaults.ts              Carte d'origine mise en forme
    menu.ts                  Catégories et fonctions d'affichage de la carte
    ingredients.ts           Libellés des ingrédients et des bases (carte d'origine)
    photos.ts                Photos d'origine + photos du site
    site.ts                  Nom, liens, horaires calculés, téléphone
scripts/
  sanity-pull.mjs            Récupère le contenu de l'admin avant chaque build (+ note Google)
  export-carte.ts            Exporte la carte d'origine vers studio/seed/ (import initial)
studio/                      Espace admin Sanity (voir ADMIN.md)
  lib/jsonld.ts              Données structurées schema.org (Restaurant + Menu)
```

## Photos

Spécialités Stazione : vraies photos de la carte papier, détourées (`public/photos/*.webp`).
Pizzas Anchois, Napoli, Tartuffo, Royale, La Stazione, Spianata, devanture et livraison : photos publiées par la pizzeria sur Google Maps (`OWNER` dans `src/data/photos.ts`), à télécharger dans `public/photos/` avant la mise en ligne définitive.


En attendant les photos de la pizzeria, le site affiche des photos libres de droits de Pexels
(licence Pexels : usage commercial autorisé, attribution non obligatoire), chargées depuis leur CDN.
Pour passer aux vraies photos : les déposer dans `public/photos/`, puis dans `src/data/photos.ts`
remplacer l'identifiant Pexels par le chemin (`margherita: "/photos/margherita.jpg"`).

## Direction artistique

« Trattoria lumineuse », inspirée de delarte.fr : fond crème, orange `#F4A43A` et bleu ardoise `#2F4352` repris de la carte papier,
titres en Lilita One, texte en DM Sans (polices auto-hébergées), grandes photos, cartes à coins arrondis,
liseré ardoise et orange. Bandeau promo ardoise en haut, barre Itinéraire / Commander fixe en bas sur mobile.

## Audit des concurrents (résumé)

Sites étudiés : Pizza Mongelli, La Bella Pizza (Marseille 6e), Chez Sauveur (13001).
Ce qui revient : la carte est souvent absente ou cachée derrière un bouton, sans prix ; l'adresse et le téléphone sont difficiles à trouver ; numéros et liens incohérents d'une page à l'autre.
Ce que fait ce site : la carte complète avec prix dès l'accueil, une page par pizza, une seule source de données pour éviter les incohérences, et l'appel en un geste sur mobile.

Voir `A-FOURNIR.md` pour la liste des éléments à demander à la pizzeria.
