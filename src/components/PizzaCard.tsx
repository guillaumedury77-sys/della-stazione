import Link from "next/link";
import { formatPrice, getCategory, ingredientLine, isVegetarian, type Pizza } from "@/data/menu";
import { ArrowIcon, ChiliIcon, LeafIcon } from "./Icons";
import { Photo } from "./Photo";

export function PizzaBadges({ pizza }: { pizza: Pizza }) {
  const veg = isVegetarian(pizza) && pizza.category !== "nutella";
  if (!veg && !pizza.spicy) return null;
  return (
    <>
      {veg && (
        <span className="badge badge--veg">
          <LeafIcon />
          Végétarienne
        </span>
      )}
      {pizza.spicy && (
        <span className="badge badge--hot">
          <ChiliIcon />
          Piquante
        </span>
      )}
    </>
  );
}

export const pizzaLabel = (p: Pizza) =>
  p.category === "stazione" ? `${p.name}, spécialité Stazione` : p.category === "panuozzo" ? `Panuozzo ${p.name}` : p.name;

export function PizzaCard({ pizza }: { pizza: Pizza }) {
  const cat = getCategory(pizza.category);
  return (
    <Link href={`/pizzas/${pizza.slug}/`} className="card">
      <div className={`card__media ${pizza.cutout ? "card__media--cutout" : "card__media--round"}`}>
        <Photo src={pizza.photo} alt={`${pizzaLabel(pizza)}, ${cat.name.toLowerCase()}`} width={400} />
        <div className="card__badges">
          <PizzaBadges pizza={pizza} />
        </div>
      </div>
      <div className="card__body">
        <h3 className="card__name">{pizza.name}</h3>
        <p className="card__tip">{pizza.tip}</p>
        <p className="card__desc">{ingredientLine(pizza) || (pizza.priceWithCan ? "Format mini" : "")}</p>
        <div className="card__foot">
          <span className="price">
            {formatPrice(pizza.price)}
            {pizza.priceWithCan && <small>{formatPrice(pizza.priceWithCan)} avec canette</small>}
          </span>
          <span className="card__more" aria-hidden="true">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}
