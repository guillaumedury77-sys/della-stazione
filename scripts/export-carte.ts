/**
 * Exporte la carte actuelle (src/data) vers studio/seed/carte.json,
 * le fichier que l'admin importe une fois au démarrage (npm run import-carte dans studio/).
 * Usage : npx tsx scripts/export-carte.ts
 */
import {copyFileSync, mkdirSync, writeFileSync} from "node:fs";
import {DEFAULT_CONTENT} from "../src/data/defaults";

const out = "studio/seed";
mkdirSync(`${out}/photos`, {recursive: true});

/** "/photos/x.webp" -> "local:x.webp" (copié dans studio/seed/photos), 1234 -> "pexels:1234" */
const photoSource = (ref: number | string | null) => {
  if (ref === null) return null;
  if (typeof ref === "number") return `pexels:${ref}`;
  const file = ref.replace(/^\/photos\//, "");
  copyFileSync(`public${ref}`, `${out}/photos/${file}`);
  return `local:${file}`;
};

const c = DEFAULT_CONTENT;
const data = {
  infos: c.infos,
  offres: c.offres,
  horaires: c.horaires,
  avis: c.avis,
  pizzas: c.pizzas.map((p) => ({...p, photo: photoSource(p.photo)})),
  desserts: c.desserts.map((d) => ({...d, photo: photoSource(d.photo)})),
  boissons: c.boissons.map((d) => ({...d, photo: photoSource(d.photo)})),
};
writeFileSync(`${out}/carte.json`, JSON.stringify(data, null, 2) + "\n");
console.log(`carte.json : ${data.pizzas.length} pizzas, ${data.desserts.length} desserts, ${data.boissons.length} boissons.`);
