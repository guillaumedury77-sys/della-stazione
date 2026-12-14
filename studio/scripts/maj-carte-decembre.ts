/**
 * Mise à jour de la carte d'après la carte papier du 14 décembre 2026 (à lancer une fois) :
 *
 *   npm run maj-carte
 *
 * - Classiques : ajoute la Moitié-moitié.
 * - Spéciales : ajoute la Pesto ; la Gold prend des pommes de terre.
 * - Traditionnelles : ajoute la Provençale ; la Poulet n'a plus d'oignons.
 * - Spécialités Stazione : Feta, Spécial, Gold, Veggie (la Fromage est retirée du site, pas supprimée).
 * - Nouvelle catégorie Panuozzo : Mortadella, Saumon, Veggie, Di Parma.
 * - Desserts : ajoute Tiramisu et Panuozzo Nutella.
 * - Formules, bandeau du haut, horaires du flyer, liens Uber Eats et Deliveroo, réglages d'apparence.
 *
 * Relancer le script ne crée pas de doublons : les nouveaux documents ne sont créés que s'ils n'existent pas.
 * Tout est envoyé en une seule fois, à la fin : le site n'est reconstruit qu'une fois.
 */
import {createReadStream} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {LexoRank} from 'lexorank'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-02-19'})
const seedDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'seed')
const log = (msg: string) => console.log(`  ${msg}`)
/** Toutes les modifications, envoyées ensemble à la fin. */
const tx = client.transaction()

type Doc = {_id: string; orderRank?: string; photo?: unknown}

/** Rangs d'ordre : insère les nouveaux documents juste après `apres`, dans l'ordre donné. */
async function rangsApres(type: string, apres: string, n: number): Promise<string[]> {
  const docs = await client.fetch<Doc[]>(
    `*[_type == $type && defined(orderRank) && !(_id in path("drafts.**"))] | order(orderRank asc){_id, orderRank}`,
    {type},
  )
  const i = docs.findIndex((d) => d._id === apres)
  let prev = i >= 0 ? LexoRank.parse(docs[i]!.orderRank!) : LexoRank.min()
  const next = i >= 0 && docs[i + 1] ? LexoRank.parse(docs[i + 1]!.orderRank!) : LexoRank.max()
  return Array.from({length: n}, () => (prev = prev.between(next)).toString())
}

const photoDe = async (id: string) => (await client.getDocument<Doc>(id))?.photo

let photoPanuozzo: unknown
async function imagePanuozzo() {
  if (!photoPanuozzo) {
    const asset = await client.assets.upload('image', createReadStream(join(seedDir, 'photos', 'detoure-panuozzo.webp')), {
      filename: 'detoure-panuozzo.webp',
    })
    photoPanuozzo = {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
  }
  return photoPanuozzo
}

/** Crée les pizzas qui n'existent pas encore, rangées après `apres`. */
async function ajouterPizzas(apres: string, pizzas: Record<string, unknown>[]) {
  const manquantes = []
  for (const p of pizzas) if (!(await client.getDocument(p._id as string))) manquantes.push(p)
  if (manquantes.length === 0) return
  const rangs = await rangsApres('pizza', apres, manquantes.length)
  for (const [i, p] of manquantes.entries()) {
    tx.create({_type: 'pizza', available: true, spicy: false, afterBake: [], ...p, orderRank: rangs[i]} as never)
    log(`Ajoutée : ${p.name}`)
  }
}

const slug = (s: string) => ({_type: 'slug', current: s})

async function pizzas() {
  console.log('Pizzas')
  await ajouterPizzas('pizza-emmental', [
    {
      _id: 'pizza-moitie-moitie',
      name: 'Moitié-moitié',
      slug: slug('moitie-moitie'),
      category: 'classiques',
      price: 10,
      base: 'aucune',
      toppings: ['anchois', 'emmental râpé', 'olives'],
      tip: 'Pour ceux qui hésitent entre l’Anchois et l’Emmental.',
      vegetarian: false,
      photo: await photoDe('pizza-anchois'),
    },
  ])
  await ajouterPizzas('pizza-parma', [
    {
      _id: 'pizza-pesto',
      name: 'Pesto',
      slug: slug('pesto'),
      category: 'speciales',
      price: 15,
      base: 'tomate',
      toppings: ['mozzarella', 'pesto', 'poivrons', 'tomates cerises', 'stracciatella'],
      tip: 'Fraîche et parfumée, pour les amateurs de basilic.',
      vegetarian: true,
      photo: await photoDe('pizza-margherita'),
    },
  ])
  await ajouterPizzas('pizza-4-fromages', [
    {
      _id: 'pizza-provencale',
      name: 'Provençale',
      slug: slug('provencale'),
      category: 'traditionnelles',
      price: 13,
      base: 'choix',
      toppings: ['mozzarella', 'pommes de terre', 'poivrons', 'oignons', 'champignons de Paris'],
      tip: 'Pour les amateurs de légumes, sans viande.',
      vegetarian: true,
      photo: await photoDe('pizza-vegetariano'),
    },
  ])

  const corrections: [string, Record<string, unknown>, string][] = [
    ['pizza-poulet', {toppings: ['mozzarella', 'poulet', 'poivrons']}, 'Poulet : sans oignons'],
    ['pizza-gold', {toppings: ['mozzarella', 'poulet', 'champignons de Paris', 'pommes de terre']}, 'Gold : avec pommes de terre'],
    ['pizza-stazione-fromage', {available: false}, 'Spécialité Fromage : retirée du site (pas supprimée)'],
    ['pizza-stazione-classique', {name: 'Feta', price: 9}, 'Spécialité Classique : devient Feta, 9 €'],
    [
      'pizza-stazione-special',
      {toppings: ['emmental', 'viande hachée', 'poivrons', 'oignons', 'jaune d’œuf']},
      'Spécialité Spécial : avec oignons',
    ],
    [
      'pizza-stazione-legumes',
      {name: 'Veggie', toppings: ['emmental', 'oignons', 'poivrons', 'champignons', 'courgettes', 'stracciatella'], vegetarian: true},
      'Spécialité Légumes : devient Veggie, avec stracciatella',
    ],
  ]
  for (const [id, champs, texte] of corrections) {
    if (!(await client.getDocument(id))) continue
    tx.patch(id, (p) => p.set(champs))
    log(texte)
  }

  const photo = await imagePanuozzo()
  await ajouterPizzas('pizza-stazione-legumes', [
    {
      _id: 'pizza-panuozzo-mortadella',
      name: 'Mortadella',
      slug: slug('panuozzo-mortadella'),
      category: 'panuozzo',
      price: 9,
      base: 'aucune',
      toppings: ['mortadella', 'roquette', 'tomates cerises', 'stracciatella', 'huile d’olive', 'sauce pesto ou sauce balsamique'],
      tip: 'Le panuozzo à l’italienne, avec mortadella et stracciatella.',
      vegetarian: false,
      photo,
    },
    {
      _id: 'pizza-panuozzo-saumon',
      name: 'Saumon',
      slug: slug('panuozzo-saumon'),
      category: 'panuozzo',
      price: 9,
      base: 'aucune',
      toppings: ['saumon', 'roquette', 'stracciatella', 'huile d’olive ou sauce balsamique'],
      tip: 'Frais et léger, pour les amateurs de saumon.',
      vegetarian: false,
      photo,
    },
    {
      _id: 'pizza-panuozzo-veggie',
      name: 'Veggie',
      slug: slug('panuozzo-veggie'),
      category: 'panuozzo',
      price: 9,
      base: 'artichaut',
      toppings: ['roquette', 'tomates cerises', 'aubergine maison', 'courgettes', 'huile d’olive', 'sauce pesto ou sauce balsamique'],
      tip: 'Pour les végétariens et les amateurs de légumes.',
      vegetarian: true,
      photo,
    },
    {
      _id: 'pizza-panuozzo-di-parma',
      name: 'Di Parma',
      slug: slug('panuozzo-di-parma'),
      category: 'panuozzo',
      price: 9.5,
      base: 'aucune',
      toppings: ['jambon de Parme', 'roquette', 'tomates cerises', 'copeaux de parmesan', 'huile d’olive', 'sauce pesto ou sauce balsamique'],
      tip: 'Pour les amateurs de jambon de Parme.',
      vegetarian: false,
      photo,
    },
  ])
}

async function desserts() {
  console.log('Desserts')
  const nouveaux = [
    {_id: 'dessert-tiramisu', name: 'Tiramisu', price: 3.5},
    {_id: 'dessert-panuozzo-nutella', name: 'Panuozzo Nutella', price: 5},
  ]
  const manquants = []
  for (const d of nouveaux) if (!(await client.getDocument(d._id))) manquants.push(d)
  if (manquants.length === 0) return
  const dernier = await client.fetch<string | null>(`*[_type == "dessert" && !(_id in path("drafts.**"))] | order(orderRank desc)[0]._id`)
  const rangs = await rangsApres('dessert', dernier ?? '', manquants.length)
  for (const [i, d] of manquants.entries()) {
    tx.create({_type: 'dessert', available: true, ...d, orderRank: rangs[i]})
    log(`Ajouté : ${d.name} (sans photo, à ajouter dans l’admin)`)
  }
}

const ref = (id: string, i: number) => ({_type: 'reference', _ref: id, _key: `p${i}`})

async function offres() {
  console.log('Offres et bandeau')
  const formules = [
    {qty: 3, title: 'pizzas classiques', detail: 'Anchois ou Emmental', deal: '25 €', photos: ['pizza-anchois']},
    {qty: 3, title: 'pizzas achetées', detail: 'Hors classiques', deal: '1 bouteille offerte'},
    {qty: 5, title: 'pizzas achetées', detail: 'Hors classiques', deal: '2 bouteilles offertes', dealDetail: 'ou 1 bouteille de vin offerte'},
    {
      title: 'Formule Panuozzo ou Spécialité',
      detail: 'Au choix, avec une boisson 33 cl et un dessert au choix',
      deal: '11,50 €',
      photos: ['pizza-panuozzo-mortadella', 'pizza-stazione-gold'],
    },
  ].map(({photos, ...f}, i) => ({
    _type: 'formule',
    _key: `f${i}`,
    ...f,
    ...(photos && {pizzasPhoto: photos.map(ref)}),
  }))
  tx.patch('offres', (p) =>
    p.set({
      formules,
      bandeau: [
        'Livraison gratuite dès 8 € de commande',
        '3 pizzas classiques pour 25 €',
        'Formule Panuozzo ou Spécialité à 11,50 €',
      ],
    }),
  )
  log('4 formules et 3 messages de bandeau')
}

async function horaires() {
  console.log('Horaires')
  const semaine = {_type: 'creneau', ferme: false, ouverture: '11:30', fermeture: '14:30', deuxServices: true, ouverture2: '18:00', fermeture2: '22:30'}
  const weekEnd = {_type: 'creneau', ferme: false, ouverture: '18:00', fermeture: '22:30', deuxServices: false}
  const champs = {lundi: semaine, mardi: semaine, mercredi: semaine, jeudi: semaine, vendredi: semaine, samedi: weekEnd, dimanche: weekEnd}
  tx.patch('horaires', (p) => p.set(champs))
  // Une modification en cours (brouillon) remplacerait ces horaires à la prochaine publication : on la met à jour aussi.
  if (await client.getDocument('drafts.horaires')) tx.patch('drafts.horaires', (p) => p.set(champs))
  log('Lundi au vendredi 11h30–14h30 et 18h–22h30, samedi et dimanche 18h–22h30')
}

async function infos() {
  console.log('Téléphone et adresse')
  tx.patch('infos', (p) =>
    p.setIfMissing({
      uberEats: 'https://www.ubereats.com/fr/store/pizzeria-della-stazione/kCY2znqkShWlukbpL_nEdg',
      deliveroo: 'https://deliveroo.fr/fr/menu/marseille/marseille-palais-longchamp/pizzeria-della-stazione-37-rue-de-la-rotonde',
    }),
  )
  log('Liens Uber Eats et Deliveroo')
}

async function apparence() {
  console.log('Apparence du site')
  tx.createIfNotExists({_id: 'apparence', _type: 'apparence', cadreForme: 'rond', cadreEpaisseur: 0})
  log('Réglages créés (couleurs d’origine)')
}

async function main() {
  await pizzas()
  await desserts()
  await offres()
  await horaires()
  await infos()
  await apparence()
  console.log('\nEnvoi…')
  await tx.commit({visibility: 'async'})
  console.log('Terminé. Le site est à jour 1 à 2 minutes plus tard.')
}

main().catch((err) => {
  console.error('Échec :', err.message)
  process.exit(1)
})
