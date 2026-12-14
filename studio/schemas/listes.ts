/** Listes fixes partagées par les formulaires. Les valeurs (« value ») sont lues par le site : ne pas les renommer. */

export const CATEGORIES = [
  {title: 'Classiques', value: 'classiques'},
  {title: 'Traditionnelles', value: 'traditionnelles'},
  {title: 'Spéciales', value: 'speciales'},
  {title: 'Spécialités Stazione', value: 'stazione'},
  {title: 'Panuozzo', value: 'panuozzo'},
  {title: 'Mini', value: 'mini'},
  {title: 'Pizzas au Nutella', value: 'nutella'},
] as const

export const BASES = [
  {title: 'Sauce tomate', value: 'tomate'},
  {title: 'Crème fraîche', value: 'creme'},
  {title: 'Crème', value: 'cremeSimple'},
  {title: 'Sauce tomate ou crème fraîche, au choix', value: 'choix'},
  {title: 'Crème de truffe', value: 'truffe'},
  {title: "Crème d'artichaut", value: 'artichaut'},
  {title: 'Nutella', value: 'nutella'},
  {title: 'Aucune', value: 'aucune'},
] as const

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const

export const categoryTitle = (value?: string) => CATEGORIES.find((c) => c.value === value)?.title ?? ''

/** 10 -> « 10 € », 3.5 -> « 3,50 € » */
export const euros = (n?: number) =>
  typeof n === 'number' ? (Number.isInteger(n) ? `${n} €` : `${n.toFixed(2).replace('.', ',')} €`) : ''
