/**
 * Documents uniques (un seul exemplaire chacun) : infos, offres, horaires, avis.
 * Leur identifiant est fixe et égal à leur type (« infos », « horaires »…).
 */
import {defineArrayMember, defineField, defineType} from 'sanity'
import {AvisIcon, HorairesIcon, InfosIcon, OffresIcon} from '../tools/icones'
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
      name: 'promo',
      title: 'Bandeau orange en haut du site',
      description: 'Une phrase courte. Exemple : « Livraison gratuite dès 8 € de commande ».',
      type: 'string',
      validation: (r) => r.max(110).warning('Plus court, ce sera plus lisible sur téléphone.'),
    }),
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
              title: 'Nombre de pizzas',
              type: 'number',
              validation: (r) => r.required().integer().min(1),
            }),
            defineField({
              name: 'title',
              title: 'Texte après le nombre',
              description: 'Exemple : « pizzas classiques » ou « pizzas achetées ».',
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
          ],
          preview: {
            select: {qty: 'qty', title: 'title', deal: 'deal'},
            prepare: ({qty, title, deal}) => ({title: `${qty ?? '?'} ${title ?? ''}`, subtitle: deal}),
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

export const SINGLETONS = ['infos', 'offres', 'horaires', 'avis'] as const
