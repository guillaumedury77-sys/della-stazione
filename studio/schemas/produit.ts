import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'
import {BoissonIcon, DessertIcon} from '../tools/icones'
import {euros} from './listes'

const champs = (type: 'dessert' | 'boisson') => [
  defineField({name: 'name', title: 'Nom', type: 'string', validation: (r) => r.required().error('Indiquez le nom.')}),
  defineField({
    name: 'price',
    title: 'Prix (€)',
    description: 'Exemple : 3.50',
    type: 'number',
    validation: (r) => r.required().min(0).error('Indiquez le prix.'),
  }),
  defineField({name: 'photo', title: 'Photo', type: 'image', options: {hotspot: true, accept: 'image/*'}}),
  defineField({
    name: 'available',
    title: 'Afficher sur le site',
    type: 'boolean',
    initialValue: true,
  }),
  orderRankField({type}),
]

const apercu = {
  select: {title: 'name', price: 'price', media: 'photo', available: 'available'},
  prepare: ({title, price, media, available}: {title?: string; price?: number; media?: unknown; available?: boolean}) => ({
    title: title || 'Sans nom',
    subtitle: [euros(price), available === false ? 'masqué' : ''].filter(Boolean).join(' · '),
    media: media as never,
  }),
}

export const dessert = defineType({
  name: 'dessert',
  title: 'Dessert',
  type: 'document',
  icon: DessertIcon,
  orderings: [orderRankOrdering],
  fields: champs('dessert'),
  preview: apercu,
})

export const boisson = defineType({
  name: 'boisson',
  title: 'Boisson',
  type: 'document',
  icon: BoissonIcon,
  orderings: [orderRankOrdering],
  fields: champs('boisson'),
  preview: apercu,
})
