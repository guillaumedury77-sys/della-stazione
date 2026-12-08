import Link from "next/link";
import { site } from "@/data/site";

/**
 * Logo redessiné d'après la carte papier : monogramme « DS » dans un carré doré,
 * nom en capitales. À remplacer par le fichier d'origine dès que la pizzeria le fournit.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden="true">
      <rect width="500" height="500" fill="var(--gold)" />
      <g fill="none" stroke="var(--slate-dark)" strokeWidth="44" strokeLinejoin="round" strokeLinecap="round">
        {/* D fermé, plus grand, en haut */}
        <path d="M128 96 H282 C368 96 404 142 404 202 C404 262 368 308 282 308 H128 Z" />
        {/* S plus petit : sa boucle haute se loge dans le bas du D */}
        <path d="M360 258 C344 232 302 224 262 226 C212 229 184 244 186 266 C188 290 220 298 266 306 C324 316 356 330 354 362 C352 394 310 410 254 410 C210 410 174 400 156 382" />
      </g>
    </svg>
  );
}

export function Logo({ asLink = true }: { asLink?: boolean }) {
  const inner = (
    <>
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">Della Stazione</span>
        <span className="logo__sub">Pizzeria, Marseille</span>
      </span>
    </>
  );
  return asLink ? (
    <Link href="/" className="logo" aria-label={`${site.name}, accueil`}>
      {inner}
    </Link>
  ) : (
    <span className="logo">{inner}</span>
  );
}
