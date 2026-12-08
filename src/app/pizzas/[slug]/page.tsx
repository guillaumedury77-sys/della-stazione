import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhoneIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { PizzaBadges, PizzaCard, pizzaLabel } from "@/components/PizzaCard";
import { BASES } from "@/data/ingredients";
import { formatPrice, getCategory, getPizza, ingredientLine, PIZZAS, pizzasIn } from "@/data/menu";
import { photoUrl } from "@/data/photos";
import { site } from "@/data/site";
import { jsonLdScript } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PIZZAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pizza = getPizza((await params).slug);
  if (!pizza) return {};
  const label = pizzaLabel(pizza);
  return {
    title: `${label}, ${formatPrice(pizza.price)}`,
    description: `${label} : ${ingredientLine(pizza) || "format mini"}. ${pizza.tip} Pizzeria Della Stazione, ${site.address.street}, ${site.address.city}.`,
    alternates: { canonical: `/pizzas/${pizza.slug}/` },
    openGraph: { images: [absolute(photoUrl(pizza.photo, 1200, 630))] },
  };
}

const absolute = (url: string) => (url.startsWith("/") ? `${site.url}${url}` : url);

const list = (items: readonly string[]) => items.join(", ");

export default async function PizzaPage({ params }: Props) {
  const pizza = getPizza((await params).slug);
  if (!pizza) notFound();

  const cat = getCategory(pizza.category);
  const others = pizzasIn(pizza.category)
    .filter((p) => p.slug !== pizza.slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: pizzaLabel(pizza),
    description: ingredientLine(pizza),
    image: absolute(photoUrl(pizza.photo, 1200)),
    offers: { "@type": "Offer", price: pizza.price.toFixed(2), priceCurrency: "EUR" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <nav className="wrap crumbs" aria-label="Fil d'Ariane">
        <ol>
          <li>
            <Link href="/">Accueil</Link>
          </li>
          <li>
            <Link href={`/#${cat.id}`}>{cat.name}</Link>
          </li>
          <li aria-current="page">{pizza.name}</li>
        </ol>
      </nav>

      <article className="wrap dish">
        <div>
          <div className={`dish__photo ${pizza.cutout ? "dish__photo--cutout" : "dish__photo--round"}`}>
            <Photo src={pizza.photo} alt={pizzaLabel(pizza)} width={800} priority />
          </div>
          <p className="photo-note">Photo non contractuelle.</p>
        </div>
        <div>
          <Link className="dish__cat" href={`/#${cat.id}`}>
            {cat.name}
          </Link>
          <h1 className="dish__name">{pizza.name}</h1>
          <p className="dish__price">
            {formatPrice(pizza.price)}
            {pizza.priceWithCan && <small>{formatPrice(pizza.priceWithCan)} avec une canette</small>}
          </p>

          <p className="dish__story">{pizza.tip}</p>
          <dl className="compo">
            {pizza.base && (
              <>
                <dt>Base</dt>
                <dd>{BASES[pizza.base].label}</dd>
              </>
            )}
            {pizza.toppings.length > 0 && (
              <>
                <dt>Garniture</dt>
                <dd>{list(pizza.toppings)}</dd>
              </>
            )}
            {pizza.afterBake.length > 0 && (
              <>
                <dt>Après cuisson</dt>
                <dd>{list(pizza.afterBake)}</dd>
              </>
            )}
            {pizza.category === "mini" && (
              <>
                <dt>Format</dt>
                <dd>Mini, seule ou avec une canette</dd>
              </>
            )}
          </dl>
          <div className="badges">
            <PizzaBadges pizza={pizza} />
          </div>

          <div className="hero__ctas">
            <a className="btn btn--green" href={`tel:${site.phoneIntl}`}>
              <PhoneIcon />
              Commander au {site.phone}
            </a>
            <Link className="btn btn--line" href="/#carte">
              Toute la carte
            </Link>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="wrap related" aria-labelledby="related-t">
          <h2 className="title" id="related-t">
            Dans la même famille
          </h2>
          <ul className="grid">
            {others.map((p, i) => (
              <li key={p.slug} data-reveal style={{ ["--d" as string]: i }}>
                <PizzaCard pizza={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
