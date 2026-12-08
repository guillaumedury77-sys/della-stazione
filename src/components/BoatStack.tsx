/** Pile de spécialités Stazione (vraies photos détourées) pour illustrer « 3 » ou « 5 » pizzas. */
const BOATS = ["fromage", "gold", "classique", "special", "legumes"];

export function BoatStack({ count }: { count: number }) {
  return (
    <span className="stack" aria-hidden="true" style={{ ["--n" as string]: count }}>
      {Array.from({ length: count }, (_, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={`/photos/stazione-${BOATS[i % BOATS.length]}.webp`}
          alt=""
          width={120}
          height={67}
          loading="lazy"
          style={{ ["--i" as string]: i }}
        />
      ))}
    </span>
  );
}
