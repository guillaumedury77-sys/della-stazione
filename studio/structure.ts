import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import type {StructureResolver} from 'sanity/structure'
import {CATEGORIES} from './schemas/listes'
import {
  ApparenceIcon,
  AvisIcon,
  BoissonIcon,
  DessertIcon,
  HorairesIcon,
  InfosIcon,
  ListeIcon,
  OffresIcon,
  PizzaIcon,
} from './tools/icones'

/** Colonne de gauche de l'onglet « Modifier ». Les identifiants servent d'adresse (/modifier/pizzas…). */
export const structure: StructureResolver = (S, context) => {
  const unique = (id: string, title: string, icon: React.ComponentType) =>
    S.listItem()
      .id(id)
      .title(title)
      .icon(icon)
      .child(S.document().schemaType(id).documentId(id).title(title))

  return S.list()
    .title('Que voulez-vous modifier ?')
    .items([
      S.listItem()
        .id('pizzas')
        .title('Pizzas')
        .icon(PizzaIcon)
        .child(
          S.list()
            .title('Pizzas, par catégorie')
            .items([
              ...CATEGORIES.map((c) =>
                orderableDocumentListDeskItem({
                  type: 'pizza',
                  id: `pizzas-${c.value}`,
                  title: c.title,
                  icon: PizzaIcon,
                  filter: 'category == $cat',
                  params: {cat: c.value},
                  S,
                  context,
                }),
              ),
              S.divider(),
              S.documentTypeListItem('pizza').id('toutes').title('Toutes les pizzas (A → Z)').icon(ListeIcon),
            ]),
        ),
      orderableDocumentListDeskItem({type: 'dessert', id: 'desserts', title: 'Desserts', icon: DessertIcon, S, context}),
      orderableDocumentListDeskItem({type: 'boisson', id: 'boissons', title: 'Boissons', icon: BoissonIcon, S, context}),
      S.divider(),
      unique('offres', 'Offres et bandeau', OffresIcon),
      unique('horaires', 'Horaires', HorairesIcon),
      unique('infos', 'Téléphone et adresse', InfosIcon),
      unique('avis', 'Avis Google', AvisIcon),
      S.divider(),
      unique('apparence', 'Apparence du site', ApparenceIcon),
    ])
}
