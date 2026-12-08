/** Illustrations des desserts et boissons, aux couleurs de la carte (ardoise, orange, sable). */
const S = "var(--slate-dark)";
const O = "var(--orange)";
const G = "var(--gold)";

function Icon({ name }: { name: string }) {
  const n = name.toLowerCase();
  if (n.includes("tarte"))
    return (
      <>
        <path d="M8 34 40 22v12a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4Z" fill={G} />
        <path d="M8 34 40 22v5L8 39Z" fill={S} />
        <path d="M8 30 40 18l2 4-34 12Z" fill={O} />
        <path d="M24 12c1.5 2 1.5 4 0 6" stroke={S} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </>
    );
  if (n.includes("muffin"))
    return (
      <>
        <path d="M12 26h24l-3 14H15Z" fill={O} />
        <path d="M17 26v14M24 26v14M31 26v14" stroke={S} strokeWidth="1.6" opacity=".35" />
        <path d="M10 26c0-8 6-14 14-14s14 6 14 14Z" fill={S} />
        <circle cx="19" cy="20" r="1.6" fill={G} />
        <circle cx="27" cy="17" r="1.6" fill={G} />
        <circle cx="30" cy="22" r="1.6" fill={G} />
      </>
    );
  if (n.includes("eau"))
    return (
      <>
        <rect x="20" y="6" width="8" height="5" rx="1.5" fill={S} />
        <path d="M18 11h12l2 6v21a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V17Z" fill={G} />
        <rect x="16" y="22" width="16" height="9" fill={O} />
      </>
    );
  if (n.includes("canette"))
    return (
      <>
        <path d="M16 10h16l2 4v22l-2 4H16l-2-4V14Z" fill={O} />
        <rect x="14" y="18" width="20" height="12" fill={S} />
        <path d="M18 10h12" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="24" r="3" fill={G} />
      </>
    );
  if (n.includes("bière") || n.includes("biere"))
    return (
      <>
        <path d="M13 16h18v20a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4Z" fill={O} />
        <path d="M31 20h4a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-4" stroke={S} strokeWidth="3" fill="none" />
        <path d="M12 17c0-4 3-7 6-7 1-2 3-3 5-3s4 1 5 3c3 0 5 3 5 6Z" fill={G} />
        <path d="M18 22v12M24 22v12" stroke={S} strokeWidth="1.6" opacity=".35" />
      </>
    );
  if (n.includes("vin"))
    return (
      <>
        <path d="M15 8h18c0 9-3 15-9 15S15 17 15 8Z" fill={S} />
        <path d="M16 13h16c-1 6-4 9-8 9s-7-3-8-9Z" fill={O} />
        <path d="M24 23v12M17 39h14" stroke={S} strokeWidth="3" strokeLinecap="round" />
      </>
    );
  // bouteille de boisson
  return (
    <>
      <rect x="20" y="5" width="8" height="5" rx="1.5" fill={S} />
      <path d="M20 10h8v5c4 2 5 5 5 9v14a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V24c0-4 1-7 5-9Z" fill={S} />
      <rect x="15" y="24" width="18" height="9" fill={O} />
      <path d="M19 28h10" stroke={G} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

export function TreatIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <Icon name={name} />
    </svg>
  );
}
