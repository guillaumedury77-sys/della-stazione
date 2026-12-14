/**
 * Documents uniques (un seul exemplaire chacun) : infos, offres, horaires, avis, apparence.
 * Leur identifiant est fixe et égal à leur type (« infos », « horaires »…).
 */
import {defineArrayMember, defineField, defineType} from 'sanity'
import {CouleurInput} from '../tools/CouleurInput'
import {FORMES, FormeInput} from '../tools/FormeInput'
import {ApparenceIcon, AvisIcon, HorairesIcon, InfosIcon, OffresIcon} from '../tools/icones'
import {JOURS} from './listes'

// ——— Horaires

/** Heures proposées dans les menus déroulants : de 6h à minuit, par quart d'heure. */
const HEURES = Array.from({length: (24 - 6) * 4 + 1}, (_, i) => {
  const minutes = 6 * 60 + i * 15
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  const title = h === 24 ? 'minuit' : m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`
  return {title, value}
})

type Jour = {ferme?: boolean; ouverture?: string; fermeture?: string; deuxServices?: boolean; ouverture2?: string}
const heureRequise = (v: unknown, besoin: boolean) => (!besoin || v ? true : 'Choisissez une heure.')

export const creneau = defineType({
  name: 'creneau',
  title: 'Horaires du jour',
  type: 'object',
  options: {columns: 2},
  fields: [
    defineField({name: 'ferme', title: 'Fermé ce jour-là', type: 'boolean', initialValue: false}),
    defineField({
      name: 'deuxServices',
      title: 'Midi et soir (fermé entre les deux)',
      type: 'boolean',
      initialValue: false,
      hidden: ({parent}) => Boolean(parent?.ferme),
    }),
    defineField({
      name: 'ouverture',
      title: 'Ouverture',
      type: 'string',
      options: {list: HEURES},
      hidden: ({parent}) => Boolean(parent?.ferme),
      validation: (r) => r.custom((v, ctx) => heureRequise(v, !(ctx.parent as Jour)?.ferme)),
    }),
    defineField({
      name: 'fermeture',
      title: 'Fermeture',
      type: 'string',
      options: {list: HEURES},
      hidden: ({parent}) => Boolean(parent?.ferme),
      validation: (r) =>
        r.custom((v, ctx) => {
          const p = ctx.parent as Jour
          if (p?.ferme) return true
          if (!v) return 'Choisissez une heure.'
          return p?.ouverture && v <= p.ouverture ? 'La fermeture doit être après l’ouverture.' : true
        }),
    }),
    defineField({
      name: 'ouverture2',
      title: 'Réouverture le soir',
      type: 'string',
      options: {list: HEURES},
      hidden: ({parent}) => Boolean(parent?.ferme) || !parent?.deuxServices,
      validation: (r) =>
        r.custom((v, ctx) => {
          const p = ctx.parent as Jour & {fermeture?: string}
          if (p?.ferme || !p?.deuxServices) return true
          if (!v) return 'Choisissez une heure.'
          return p.fermeture && v <= p.fermeture ? 'La réouverture doit être après la fermeture du midi.' : true
        }),
    }),
    defineField({
      name: 'fermeture2',
      title: 'Fermeture le soir',
      type: 'string',
      options: {list: HEURES},
      hidden: ({parent}) => Boolean(parent?.ferme) || !parent?.deuxServices,
      validation: (r) =>
        r.custom((v, ctx) => {
          const p = ctx.parent as Jour
          if (p?.ferme || !p?.deuxServices) return true
          if (!v) return 'Choisissez une heure.'
          return p.ouverture2 && v <= p.ouverture2 ? 'La fermeture doit être après la réouverture.' : true
        }),
    }),
  ],
})

export const horaires = defineType({
  name: 'horaires',
  title: 'Horaires',
  type: 'document',
  icon: HorairesIcon,
  fields: [
    ...JOURS.map((jour) =>
      defineField({name: jour, title: jour.charAt(0).toUpperCase() + jour.slice(1), type: 'creneau'}),
    ),
    defineField({
      name: 'message',
      title: 'Message exceptionnel (facultatif)',
      description: 'Affiché au-dessus des horaires. Exemple : « Fermé le 25 décembre ». Videz la case quand il n’est plus utile.',
      type: 'string',
    }),
  ],
  preview: {prepare: () => ({title: 'Horaires'})},
})

// ——— Téléphone et adresse

export const infos = defineType({
  name: 'infos',
  title: 'Téléphone et adresse',
  type: 'document',
  icon: InfosIcon,
  fields: [
    defineField({
      name: 'phone',
      title: 'Numéro de téléphone',
      description: 'Le numéro des boutons « Appeler » et « Commander ». Exemple : 07 64 39 80 86',
      type: 'string',
      validation: (r) =>
        r
          .required()
          .custom((v) =>
            !v || /^0[1-9](\s?\d{2}){4}$/.test(v.trim()) ? true : 'Format attendu : 10 chiffres, par exemple 07 64 39 80 86',
          ),
    }),
    defineField({name: 'street', title: 'Rue', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'postalCode', title: 'Code postal', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'city', title: 'Ville', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'tagline',
      title: 'Slogan',
      description: 'La phrase en orange sous le nom, en haut de la page d’accueil.',
      type: 'string',
    }),
    defineField({
      name: 'services',
      title: 'Services',
      description: 'Tapez puis Entrée. Exemple : Sur place, À emporter, Livraison.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'access',
      title: 'Comment venir',
      description: 'Une ligne par indication. Exemple : Métro M1 et M2, arrêt Saint-Charles.',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'instagram',
      title: 'Lien Instagram (facultatif)',
      description: 'Exemple : https://www.instagram.com/… Laissez vide pour ne pas afficher de lien.',
      type: 'url',
    }),
    defineField({
      name: 'uberEats',
      title: 'Lien Uber Eats (facultatif)',
      description: 'Ajoute un bouton « Commander sur Uber Eats ». Laissez vide pour retirer le bouton.',
      type: 'url',
    }),
    defineField({
      name: 'deliveroo',
      title: 'Lien Deliveroo (facultatif)',
      description: 'Ajoute un bouton « Commander sur Deliveroo ». Laissez vide pour retirer le bouton.',
      type: 'url',
    }),
  ],
  preview: {prepare: () => ({title: 'Téléphone et adresse'})},
})

// ——— Offres et bandeau

export const offres = defineType({
  name: 'offres',
  title: 'Offres et bandeau',
  type: 'document',
  icon: OffresIcon,
  fields: [
    defineField({
      name: 'bandeau',
      title: 'Messages du bandeau du haut',
      description:
        'Le bandeau reste visible en haut de l’écran. Les messages s’affichent l’un après l’autre. Une phrase courte par message. Faites-les glisser pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'string',
          validation: (r) => r.max(70).warning('Plus court, le message tiendra sur une ligne de téléphone.'),
        }),
      ],
      validation: (r) => r.max(6),
    }),
    // Ancien bandeau d'une seule phrase, remplacé par « bandeau » : gardé invisible pour ne rien perdre.
    defineField({name: 'promo', title: 'Ancien bandeau', type: 'string', hidden: true}),
    defineField({
      name: 'freeDeliveryFrom',
      title: 'Livraison gratuite à partir de (€)',
      type: 'number',
      validation: (r) => r.min(0),
    }),
    defineField({
      name: 'formules',
      title: 'Formules',
      description: 'Les offres affichées dans la partie « Formules ». Faites-les glisser pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'formule',
          title: 'Formule',
          fields: [
            defineField({
              name: 'qty',
              title: 'Nombre de pizzas (facultatif)',
              description: 'Laissez vide pour une formule sans nombre, par exemple « Formule Panuozzo ou Spécialité ».',
              type: 'number',
              validation: (r) => r.integer().min(1),
            }),
            defineField({
              name: 'title',
              title: 'Nom de la formule',
              description:
                'Affiché après le nombre. Exemple : « pizzas classiques », « pizzas achetées » ou « Formule Panuozzo ou Spécialité ».',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({name: 'detail', title: 'Précision (facultatif)', description: 'Exemple : « Anchois ou Emmental ».', type: 'string'}),
            defineField({
              name: 'deal',
              title: 'Ce que le client obtient',
              description: 'Exemple : « 25 € » ou « 1 bouteille offerte ».',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({name: 'dealDetail', title: 'Variante (facultatif)', description: 'Exemple : « ou 1 bouteille de vin ».', type: 'string'}),
            defineField({
              name: 'pizzasPhoto',
              title: 'Pizzas montrées en photo (facultatif)',
              description:
                'Les pizzas dont la photo illustre la formule, dans l’ordre. Laissez vide pour un choix automatique.',
              type: 'array',
              of: [defineArrayMember({type: 'reference', to: [{type: 'pizza'}], options: {disableNew: true}})],
              validation: (r) => r.max(5).unique(),
            }),
          ],
          preview: {
            select: {qty: 'qty', title: 'title', deal: 'deal', media: 'pizzasPhoto.0.photo'},
            prepare: ({qty, title, deal, media}) => ({
              title: qty ? `${qty} ${title ?? ''}` : (title ?? ''),
              subtitle: deal,
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Offres et bandeau'})},
})

// ——— Avis Google

export const avis = defineType({
  name: 'avis',
  title: 'Avis Google',
  type: 'document',
  icon: AvisIcon,
  fields: [
    defineField({
      name: 'note',
      title: 'Note Google',
      description:
        'Exemple : 4,8. Si la mise à jour automatique est branchée, la note et le nombre d’avis sont repris chaque nuit sur Google : ces deux cases ne servent qu’en secours.',
      type: 'string',
    }),
    defineField({name: 'nombre', title: "Nombre d'avis", type: 'number', validation: (r) => r.integer().min(0)}),
    defineField({
      name: 'extraits',
      title: 'Avis mis en avant',
      description: 'De vrais avis Google, recopiés tels quels. Trois avis suffisent.',
      type: 'array',
      validation: (r) => r.max(6),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'extrait',
          title: 'Avis',
          fields: [
            defineField({name: 'text', title: 'Texte de l’avis', type: 'text', rows: 3, validation: (r) => r.required()}),
            defineField({name: 'author', title: 'Auteur', description: 'Exemple : Zara S.', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'when', title: 'Date (facultatif)', description: 'Exemple : Visité en novembre', type: 'string'}),
          ],
          preview: {select: {title: 'author', subtitle: 'text'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Avis Google'})},
})

// ——— Apparence du site

const couleur = (name: string, title: string, description: string, defaut: string) =>
  defineField({
    name,
    title,
    description: `${description} Couleur d’origine : ${defaut}.`,
    type: 'string',
    options: {defaut} as never,
    components: {input: CouleurInput},
    validation: (r) =>
      r.custom((v) => (!v || /^#[0-9a-f]{6}$/i.test(v) ? true : 'Format attendu : # suivi de 6 caractères, par exemple #F4A43A.')),
  })

export const apparence = defineType({
  name: 'apparence',
  title: 'Apparence du site',
  type: 'document',
  icon: ApparenceIcon,
  groups: [
    {name: 'couleurs', title: 'Couleurs', default: true},
    {name: 'photos', title: 'Cadre des photos'},
  ],
  fields: [
    {...couleur('accent', 'Couleur principale', 'Boutons, bandeau du haut, prix et petits textes de couleur.', '#F4A43A'), group: 'couleurs'},
    {...couleur('ardoise', 'Couleur foncée', 'En-tête, haut de la page d’accueil, partie « Formules » et pied de page.', '#2F4352'), group: 'couleurs'},
    {...couleur('fond', 'Couleur du fond', 'Le fond clair des pages.', '#FFF8EE'), group: 'couleurs'},
    {...couleur('titres', 'Titres des catégories', 'Les titres « Classiques », « Spéciales »… et l’onglet actif de la carte.', '#2F4352'), group: 'couleurs'},
    {...couleur('bandeauFond', 'Fond du bandeau du haut', 'Par défaut, la couleur principale.', '#F4A43A'), group: 'couleurs'},
    {
      ...couleur('bandeauTexte', 'Texte du bandeau du haut', 'Si la couleur choisie se lit mal sur le fond, le site prend une couleur plus lisible.', '#22323E'),
      group: 'couleurs',
    },
    defineField({
      name: 'cadreForme',
      title: 'Forme des photos de pizzas',
      description: 'Pour les photos prises du dessus. Les photos détourées (spécialités Stazione, panuozzo) restent entières.',
      type: 'string',
      group: 'photos',
      options: {list: FORMES.map((f) => ({title: f.title, value: f.value}))},
      components: {input: FormeInput},
      initialValue: 'rond',
    }),
    defineField({
      name: 'cadreEpaisseur',
      title: 'Bord autour des photos',
      type: 'number',
      group: 'photos',
      options: {
        list: [
          {title: 'Aucun', value: 0},
          {title: 'Fin', value: 3},
          {title: 'Moyen', value: 6},
          {title: 'Épais', value: 10},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 0,
    }),
    {...couleur('cadreCouleur', 'Couleur du bord', 'Visible si un bord est choisi ci-dessus.', '#FFFFFF'), group: 'photos'},
    {...couleur('fondPhotos', 'Fond derrière les photos', 'Le carré derrière chaque photo de pizza. Par défaut, la couleur foncée.', '#2F4352'), group: 'photos'},
  ],
  preview: {prepare: () => ({title: 'Apparence du site'})},
})

export const SINGLETONS = ['infos', 'offres', 'horaires', 'avis', 'apparence'] as const
