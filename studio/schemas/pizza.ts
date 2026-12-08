import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'
import {PizzaIcon} from '../tools/icones'
import {BASES, CATEGORIES, categoryTitle, euros} from './listes'

export const pizza = defineType({
  name: 'pizza',
  title: 'Pizza',
  type: 'document',
  icon: PizzaIcon,
  orderings: [orderRankOrdering, {title: 'Nom (A → Z)', name: 'nom', by: [{field: 'name', direction: 'asc'}]}],
  fields: [
    defineField({
      name: 'name',
      title: 'Nom de la pizza',
      type: 'string',
      validation: (r) => r.required().error('Donnez un nom à la pizza.'),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      description: 'Dans quelle partie de la carte la pizza apparaît.',
      type: 'string',
      options: {list: [...CATEGORIES], layout: 'radio'},
      validation: (r) => r.required().error('Choisissez une catégorie.'),
    }),
    defineField({
      name: 'price',
      title: 'Prix (€)',
      description: 'Exemple : 12 ou 12.50',
      type: 'number',
      validation: (r) => r.required().min(0).error('Indiquez le prix.'),
    }),
    defineField({
      name: 'priceWithCan',
      title: 'Prix avec une canette (€)',
      type: 'number',
      hidden: ({document}) => document?.category !== 'mini',
      validation: (r) => r.min(0),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      description:
        'Une photo de la pizza vue de dessus rend le mieux. Cliquez sur le crayon pour recadrer. Sans photo, une photo d’illustration est affichée.',
      type: 'image',
      options: {hotspot: true, accept: 'image/*'},
    }),
    defineField({
      name: 'base',
      title: 'Base',
      type: 'string',
      options: {list: [...BASES], layout: 'radio'},
      initialValue: 'tomate',
    }),
    defineField({
      name: 'toppings',
      title: 'Ingrédients',
      description: 'Tapez un ingrédient puis appuyez sur Entrée. Exemple : mozzarella, jambon, champignons.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'afterBake',
      title: 'Ajoutés après cuisson (facultatif)',
      description: 'Exemple : roquette, copeaux de parmesan.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'tip',
      title: 'Petite description',
      description: 'Une phrase pour dire à qui elle plaira. Exemple : « Pour les amateurs de fromage. »',
      type: 'text',
      rows: 2,
      validation: (r) => r.max(160).warning('Restez court : une phrase suffit.'),
    }),
    defineField({
      name: 'vegetarian',
      title: 'Végétarienne',
      description: 'Affiche le badge « Végétarienne » sur le site.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'spicy',
      title: 'Piquante',
      description: 'Affiche le badge « Piquante » sur le site.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'available',
      title: 'Afficher sur le site',
      description: 'Décochez pour retirer la pizza du site sans la supprimer (rupture, pizza de saison…).',
      type: 'boolean',
      initialValue: true,
    }),
    // Champs techniques, invisibles pour le gérant.
    defineField({name: 'slug', title: 'Adresse de la page', type: 'slug', hidden: true, options: {source: 'name'}}),
    defineField({name: 'shape', title: 'Forme', type: 'string', hidden: true}),
    orderRankField({type: 'pizza'}),
  ],
  preview: {
    select: {title: 'name', price: 'price', category: 'category', media: 'photo', available: 'available'},
    prepare: ({title, price, category, media, available}) => ({
      title: title || 'Nouvelle pizza',
      subtitle: [euros(price), categoryTitle(category), available === false ? 'masquée' : ''].filter(Boolean).join(' · '),
      media,
    }),
  },
})
