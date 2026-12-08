/**
 * Dessins d'ingrédients au trait, en filigrane, comme sur le flyer de la pizzeria
 * (tomate, champignon, basilic, piment, olive, ail).
 */
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const Tomato = () => (
  <g {...P}>
    <circle cx="40" cy="44" r="26" />
    <path d="M40 18c-4-6-12-7-16-4 6 0 10 2 12 6M40 18c4-6 12-7 16-4-6 0-10 2-12 6M40 18v-8" />
    <path d="M26 40c2-6 8-10 14-10" />
  </g>
);
const Mushroom = () => (
  <g {...P}>
    <path d="M10 38c0-16 14-28 30-28s30 12 30 28Z" />
    <path d="M30 38c0 14-4 22-4 26h28c0-4-4-12-4-26" />
    <circle cx="28" cy="26" r="3" />
    <circle cx="48" cy="22" r="4" />
  </g>
);
const Basil = () => (
  <g {...P}>
    <path d="M40 72C20 60 14 36 40 8c26 28 20 52 0 64Z" />
    <path d="M40 72V16M40 30l-10-6M40 42l12-8M40 54l-12-8" />
  </g>
);
const Chili = () => (
  <g {...P}>
    <path d="M58 16c8 2 10 10 4 18-10 14-30 30-50 34 14-10 30-26 36-40 2-6 4-10 10-12Z" />
    <path d="M58 16c2-6 6-8 10-8" />
  </g>
);
const Olive = () => (
  <g {...P}>
    <path d="M8 66C28 52 48 32 70 10" />
    <ellipse cx="30" cy="38" rx="6" ry="10" transform="rotate(-40 30 38)" />
    <ellipse cx="52" cy="22" rx="5" ry="9" transform="rotate(-40 52 22)" />
    <path d="M22 56c-6-8-4-14 2-18M46 36c6-2 10 2 12 8" />
  </g>
);
const Garlic = () => (
  <g {...P}>
    <path d="M40 10c-4 10-24 16-24 36 0 14 10 22 24 22s24-8 24-22c0-20-20-26-24-36Z" />
    <path d="M40 22c-6 10-8 28-4 46M40 22c6 10 8 28 4 46M32 70h16" />
  </g>
);

const ITEMS = [
  { C: Tomato, x: "3%", y: "12%", s: 92, r: -12 },
  { C: Basil, x: "38%", y: "6%", s: 70, r: 18 },
  { C: Mushroom, x: "6%", y: "74%", s: 84, r: 8 },
  { C: Chili, x: "44%", y: "78%", s: 90, r: -6 },
  { C: Olive, x: "88%", y: "8%", s: 86, r: 12 },
  { C: Garlic, x: "90%", y: "76%", s: 70, r: -10 },
  { C: Tomato, x: "58%", y: "2%", s: 54, r: 20 },
  { C: Basil, x: "24%", y: "88%", s: 50, r: -24 },
];

export function HeroDoodles() {
  return (
    <div className="doodles" aria-hidden="true">
      {ITEMS.map(({ C, x, y, s, r }, i) => (
        <svg
          key={i}
          viewBox="0 0 80 80"
          width={s}
          height={s}
          style={{ left: x, top: y, transform: `rotate(${r}deg)` }}
        >
          <C />
        </svg>
      ))}
    </div>
  );
}
