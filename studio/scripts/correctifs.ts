/**
 * Corrections ponctuelles de la carte déjà importée dans l'admin. Sans risque à relancer :
 * chaque correction ne s'applique que si le champ est encore vide (rien de ce que le gérant a saisi n'est écrasé).
 *
 *   npm run correctifs
 */
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-02-19'})

/** Les minis : la carte donne leur goût. */
const MINIS: Record<string, string[]> = {
  'pizza-mini-emmental': ['emmental'],
  'pizza-mini-champignons': ['champignons de Paris'],
  'pizza-mini-jambon': ['jambon'],
  'pizza-mini-chevre-miel': ['chèvre', 'miel'],
}

async function main() {
  const docs = await client.fetch<{_id: string; toppings?: string[]}[]>(`*[_id in $ids]{_id, toppings}`, {
    ids: Object.keys(MINIS),
  })
  let n = 0
  for (const d of docs) {
    if (d.toppings && d.toppings.length > 0) continue
    // Végétarienne si aucun ingrédient n'est de la viande (seule la mini jambon ne l'est pas).
    await client
      .patch(d._id)
      .set({toppings: MINIS[d._id], vegetarian: d._id !== 'pizza-mini-jambon'})
      .commit()
    console.log(`Ingrédients ajoutés : ${d._id.replace('pizza-', '')}`)
    n++
  }
  console.log(n ? `\nTerminé : ${n} correction(s).` : 'Rien à corriger.')
}

main().catch((err) => {
  console.error('Échec :', err.message)
  process.exit(1)
})
