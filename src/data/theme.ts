/**
 * Couleurs et cadres choisis dans l'admin (« Apparence »), traduits en variables CSS.
 * Chaque case vide garde la couleur d'origine (globals.css). Les teintes dérivées (survol, texte orange
 * lisible, fond clair…) sont calculées ici pour que le site reste lisible quelle que soit la couleur choisie.
 */
import { CONTENT } from "./content";
import type { FormeCadre } from "./content-types";

type RGB = [number, number, number];

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** « #F4A43A », « f4a43a » ou « #fa3 » -> [244, 164, 58] ; null si ce n'est pas une couleur. */
export function parseHex(value: string | undefined): RGB | null {
  const m = value?.trim().match(HEX);
  if (!m) return null;
  const h = m[1]!.length === 3 ? [...m[1]!].map((c) => c + c).join("") : m[1]!;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

const toHex = (c: RGB) => `#${c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;

/** Mélange : t = 0 donne a, t = 1 donne b. */
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * t) as RGB;

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];

function luminance(c: RGB): number {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as RGB;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contraste WCAG entre deux couleurs (1 à 21). */
export function contrast(a: RGB, b: RGB): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Assombrit `c` jusqu'à un contraste suffisant avec `bg` (texte lisible). */
function readableOn(c: RGB, bg: RGB, ratio = 4.6): RGB {
  for (let t = 0; t <= 1; t += 0.04) {
    const candidate = mix(c, BLACK, t);
    if (contrast(candidate, bg) >= ratio) return candidate;
  }
  return BLACK;
}

/** Éclaircit `c` jusqu'à un contraste suffisant avec un fond foncé `bg`. */
function readableOnDark(c: RGB, bg: RGB, ratio = 4.5): RGB {
  for (let t = 0; t <= 1; t += 0.04) {
    const candidate = mix(c, WHITE, t);
    if (contrast(candidate, bg) >= ratio) return candidate;
  }
  return WHITE;
}

/** La plus lisible de deux couleurs de texte sur un fond donné. */
const bestText = (bg: RGB, dark: RGB, light: RGB = WHITE) => (contrast(dark, bg) >= contrast(light, bg) ? dark : light);

const EPAISSEURS = new Set([0, 3, 6, 10]);
const FORMES: FormeCadre[] = ["rond", "arrondi", "carre", "arche", "feuille"];

/** Rayons des coins du cadre des photos, par forme. */
const RAYONS: Record<FormeCadre, string> = {
  rond: "50%",
  arrondi: "18%",
  carre: "0",
  arche: "50% 50% 6% 6% / 42% 42% 6% 6%",
  feuille: "50% 6%",
};

export interface Theme {
  /** Déclarations CSS (sélecteur renforcé pour passer devant globals.css, quel que soit l’ordre de chargement). */
  css: string;
  /** Couleur de la barre du navigateur sur téléphone (celle du bandeau du haut). */
  themeColor: string;
}

export function buildTheme(a = CONTENT.apparence): Theme {
  const vars: Record<string, string> = {};
  const fond = parseHex(a.fond);
  const accent = parseHex(a.accent);
  const ardoise = parseHex(a.ardoise);
  const cream = fond ?? ([255, 248, 238] as RGB);
  const slate = ardoise ?? ([47, 67, 82] as RGB);
  const slateDark = mix(slate, BLACK, 0.28);

  if (fond) {
    vars["--cream"] = toHex(fond);
    vars["--sand"] = toHex(mix(fond, [140, 110, 80], 0.08));
    vars["--line"] = toHex(mix(fond, [140, 110, 80], 0.2));
  }
  if (accent) {
    vars["--orange"] = toHex(accent);
    vars["--orange-dark"] = toHex(mix(accent, BLACK, 0.1));
    vars["--orange-ink"] = toHex(readableOn(accent, cream));
    vars["--on-accent"] = toHex(bestText(accent, slateDark));
  }
  if (ardoise) {
    vars["--slate"] = toHex(ardoise);
    vars["--slate-dark"] = toHex(slateDark);
    vars["--slate-soft"] = toHex(mix(ardoise, WHITE, 0.88));
    if (!accent) vars["--on-accent"] = toHex(bestText([244, 164, 58], slateDark));
  }

  if (accent || ardoise) vars["--orange-on-dark"] = toHex(readableOnDark(accent ?? [244, 164, 58], slate));

  const titres = parseHex(a.titres);
  if (titres) vars["--title"] = toHex(readableOn(titres, cream, 3));

  const bandeauFond = parseHex(a.bandeauFond);
  const bandeauTexte = parseHex(a.bandeauTexte);
  if (bandeauFond) vars["--promo-bg"] = toHex(bandeauFond);
  if (bandeauTexte || bandeauFond) {
    const bg = bandeauFond ?? accent ?? ([244, 164, 58] as RGB);
    // Texte choisi s'il est lisible, sinon la couleur la plus lisible sur ce fond.
    vars["--promo-fg"] = toHex(bandeauTexte && contrast(bandeauTexte, bg) >= 3 ? bandeauTexte : bestText(bg, slateDark));
  }

  const fondPhotos = parseHex(a.fondPhotos);
  if (fondPhotos) vars["--photo-bg"] = toHex(fondPhotos);

  const forme = FORMES.includes(a.cadreForme as FormeCadre) ? (a.cadreForme as FormeCadre) : null;
  if (forme) vars["--frame-radius"] = RAYONS[forme];
  const couleurCadre = parseHex(a.cadreCouleur);
  if (couleurCadre) vars["--frame-color"] = toHex(couleurCadre);
  if (typeof a.cadreEpaisseur === "number" && EPAISSEURS.has(a.cadreEpaisseur)) vars["--frame-w"] = `${a.cadreEpaisseur}px`;

  const css = Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  // Barre du navigateur sur téléphone : même couleur que le bandeau collé en haut de l'écran.
  return { css: css ? `:root:root{${css}}` : "", themeColor: toHex(bandeauFond ?? accent ?? [244, 164, 58]) };
}
