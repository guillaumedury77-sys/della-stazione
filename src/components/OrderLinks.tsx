import { site } from "@/data/site";

/** Boutons de commande en ligne (Uber Eats, Deliveroo). Rien n'est affiché si l'admin n'a pas de lien. */
export function OrderLinks({ className = "btn btn--line", short = false }: { className?: string; short?: boolean }) {
  const links = [
    { label: "Uber Eats", href: site.uberEats },
    { label: "Deliveroo", href: site.deliveroo },
  ].filter((l) => /^https?:\/\//.test(l.href ?? ""));
  if (links.length === 0) return null;
  return (
    <>
      {links.map((l) => (
        <a key={l.label} className={className} href={l.href} target="_blank" rel="noopener noreferrer">
          {short ? l.label : `Commander sur ${l.label}`}
        </a>
      ))}
    </>
  );
}

export const hasOrderLinks = [site.uberEats, site.deliveroo].some((h) => /^https?:\/\//.test(h ?? ""));
