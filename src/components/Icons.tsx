/** Icônes inline, trait de 2 px (aucune dépendance externe). */
type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
export const ArrowIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const LeafIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
    <path d="M2 21c0-3 1.9-5.4 5.1-6" />
  </svg>
);
export const ChiliIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 7c4 0 7 2 7 5 0 5-7 9-14 10 3-3 3-8 3-11 0-2 2-4 4-4Z" />
    <path d="M12 7c0-2 1-3 3-4" />
  </svg>
);
export const DoughIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.5" />
    <circle cx="10.5" cy="10.5" r="0.8" fill="currentColor" />
    <circle cx="13.8" cy="13" r="0.8" fill="currentColor" />
  </svg>
);
export const BagIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 7h12l-1 13H7L6 7Z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const TrainIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="5" y="3" width="14" height="14" rx="3" />
    <path d="M5 11h14M9 21l-2-4M15 21l2-4" />
    <circle cx="9" cy="14" r="0.6" fill="currentColor" />
    <circle cx="15" cy="14" r="0.6" fill="currentColor" />
  </svg>
);
export const SliceIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    {/* part de pizza pleine : croûte épaisse en haut, pointe vers le bas, rondelles évidées */}
    <path d="M2.6 6.2C8.6 2.6 15.4 2.6 21.4 6.2L20.2 8.4C14.9 5.4 9.1 5.4 3.8 8.4Z" fill="currentColor" />
    <path d="M4.6 9.6C9.4 7.1 14.6 7.1 19.4 9.6L12 22Z" fill="currentColor" />
    <circle cx="10" cy="11.6" r="1.5" fill="var(--orange)" />
    <circle cx="14.3" cy="12.4" r="1.5" fill="var(--orange)" />
    <circle cx="12" cy="16.4" r="1.4" fill="var(--orange)" />
  </svg>
);
export const CheckIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);
export const FlameIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 22c4 0 7-2.8 7-7 0-4.5-3.5-7-4.5-11-2 1.6-3.5 4-3.5 6.5C9.5 9 8.6 8 8 7 6.2 9 5 11.6 5 15c0 4.2 3 7 7 7Z" />
    <path d="M12 22c-1.7 0-3-1.3-3-3.2 0-2 1.5-3 3-5 1.5 2 3 3 3 5 0 1.9-1.3 3.2-3 3.2Z" />
  </svg>
);
/** Petite pizza vue de dessus (pictogramme des formules). */
export const PizzaDot = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="11.5" fill="var(--gold)" />
    <circle cx="12" cy="12" r="8.6" fill="#e0632c" />
    <path d="M12 3.4V20.6M4.6 7.7l14.8 8.6M4.6 16.3l14.8-8.6" stroke="var(--gold)" strokeWidth="1.1" />
    <circle cx="9.3" cy="9.6" r="1.4" fill="#fff6e3" />
    <circle cx="15" cy="10.4" r="1.4" fill="#fff6e3" />
    <circle cx="12.2" cy="15.6" r="1.4" fill="#fff6e3" />
  </svg>
);
export const TruckIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);
