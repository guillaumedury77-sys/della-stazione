/**
 * Import initial de la carte dans l'admin (à lancer UNE fois, après la création du projet Sanity).
 *
 *   npm run import-carte
 *
 * Lit seed/carte.json (exporté depuis le site) et envoie : pizzas, desserts, boissons, horaires,
 * offres, infos et avis, avec leurs photos. Relancer le script ne crée pas de doublons : les documents
 * existants ne sont pas écrasés (createIfNotExists), donc les modifications faites dans l'admin sont gardées.
 */
import {createReadStream, readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {LexoRank} from 'lexorank'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-02-19'})
const here = dirname(fileURLToPath(import.meta.url))
const seedDir = join(here, '..', 'seed')
const carte = JSON.parse(readFileSync(join(seedDir, 'carte.json'), 'utf8'))

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']

/** Envoie une photo (fichier local ou photo Pexels) et renvoie le champ image Sanity. */
const cache = new Map<string, string>()
async function image(source: string) {
  if (!cache.has(source)) {
    const [kind, ref] = source.split(':') as [string, string]
    let asset
    if (kind === 'local') {
      asset = await client.assets.upload('image', createReadStream(join(seedDir, 'photos', ref)), {filename: ref})
    } else {
      const url = `https://images.pexels.com/photos/${ref}/pexels-photo-${ref}.jpeg?auto=compress&cs=tinysrgb&w=1200`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Photo Pexels ${ref} introuvable (${res.status})`)
      asset = await client.assets.upload('image', Buffer.from(await res.arrayBuffer()), {
        filename: `pexels-${ref}.jpg`,
        source: {name: 'pexels', id: ref, url: `https://www.pexels.com/photo/${ref}/`},
      })
    }
    cache.set(source, asset._id)
  }
  return {_type: 'image', asset: {_type: 'reference', _ref: cache.get(source)}}
}

/** Rangs d'ordre (glisser-déposer) dans l'ordre de la carte papier. */
function ranks(n: number) {
  let r = LexoRank.min()
  return Array.from({length: n}, () => (r = r.genNext().genNext()).toString())
}

const key = (i: number) => `k${i}`

async function main() {
  const docs: Record<string, unknown>[] = []

  docs.push({_id: 'infos', _type: 'infos', ...carte.infos})
  docs.push({
    _id: 'offres',
    _type: 'offres',
    bandeau: carte.offres.bandeau,
    freeDeliveryFrom: carte.offres.freeDeliveryFrom,
    formules: carte.offres.formules.map(({qty, photos, ...f}: {qty: number; photos?: string[]}, i: number) => ({
      _type: 'formule',
      _key: key(i),
      ...f,
      ...(qty > 0 && {qty}),
      ...(photos?.length && {
        pizzasPhoto: photos.map((slug, j) => ({_type: 'reference', _ref: `pizza-${slug}`, _key: key(j)})),
      }),
    })),
  })
  docs.push({_id: 'apparence', _type: 'apparence', cadreForme: 'rond', cadreEpaisseur: 0})
  docs.push({
    _id: 'horaires',
    _type: 'horaires',
    message: carte.horaires.message,
    ...Object.fromEntries(JOURS.map((j) => [j, {_type: 'creneau', ...carte.horaires[j]}])),
  })
  docs.push({
    _id: 'avis',
    _type: 'avis',
    note: carte.avis.note,
    nombre: carte.avis.nombre,
    extraits: carte.avis.extraits.map((e: object, i: number) => ({_type: 'extrait', _key: key(i), ...e})),
  })

  const pizzaRanks = ranks(carte.pizzas.length)
  for (const [i, p] of carte.pizzas.entries()) {
    process.stdout.write(`Pizza ${i + 1}/${carte.pizzas.length} : ${p.name}\n`)
    const {photo, cutout: _cutout, slug, ...rest} = p
    docs.push({
      _id: `pizza-${slug}`,
      _type: 'pizza',
      ...rest,
      slug: {_type: 'slug', current: slug},
      available: true,
      photo: await image(photo),
      orderRank: pizzaRanks[i],
    })
  }

  for (const type of ['dessert', 'boisson'] as const) {
    const items = type === 'dessert' ? carte.desserts : carte.boissons
    const r = ranks(items.length)
    for (const [i, d] of items.entries()) {
      process.stdout.write(`${type === 'dessert' ? 'Dessert' : 'Boisson'} : ${d.name}\n`)
      docs.push({
        _id: `${type}-${i + 1}`,
        _type: type,
        name: d.name,
        price: d.price,
        available: true,
        ...(d.photo && {photo: await image(d.photo)}),
        orderRank: r[i],
      })
    }
  }

  const tx = client.transaction()
  for (const d of docs) tx.createIfNotExists(d as {_id: string; _type: string})
  await tx.commit()
  console.log(`\nTerminé : ${docs.length} éléments importés (ceux qui existaient déjà n'ont pas été touchés).`)
}

main().catch((err) => {
  console.error('\nL’import a échoué :', err.message)
  process.exit(1)
})
