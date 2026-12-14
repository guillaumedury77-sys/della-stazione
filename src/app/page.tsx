import Link from "next/link";
import { Hours } from "@/components/Hours";
import { CheckIcon, ClockIcon, PhoneIcon, PinIcon, SliceIcon, TruckIcon } from "@/components/Icons";
import { FormulePizzas } from "@/components/FormulePizzas";
import { HeroDoodles } from "@/components/HeroDoodles";
import { Marquee } from "@/components/Marquee";
import { MapConsent } from "@/components/MapConsent";
import { MenuExplorer } from "@/components/MenuExplorer";
import { hasOrderLinks, OrderLinks } from "@/components/OrderLinks";
import { Photo } from "@/components/Photo";
import { BOISSONS, DESSERTS, FORMULES, formatPrice, ingredientLine, PIZZAS, pizzasIn } from "@/data/menu";
import { OWNER, SITE_PHOTOS } from "@/data/photos";
import { REVIEWS } from "@/data/reviews";
import { DAYS, formatSlots, fullAddress, openingGroups, openingHeadline, servicesPhrase, site, slotsFor } from "@/data/site";
import { jsonLdScript, restaurantJsonLd } from "@/lib/jsonld";

/** Boissons alcoolisées : déclenchent le message sanitaire obligatoire (loi Evin). */
const ALCOOL = /bi[eè]re|vin\b|ros[eé]|whisky|alcool|pastis|spritz|champagne|cidre/i;

const opening = openingHeadline();
const openEveryDay = DAYS.every((d) => slotsFor(d).length > 0);
const hoursSentence = openingGroups()
  .map((g) =>
    g.slots.length ? `${g.label.toLowerCase()} ${formatSlots(g.slots)}` : `fermé ${g.label.toLowerCase()}`,
  )
  .join(", ");

const PILLARS = [
  {
    icon: <SliceIcon />,
    title: "Une carte complète",
    text: `${PIZZAS.length} recettes : classiques, traditionnelles, spéciales, les spécialités Stazione, des panuozzo et des pizzas au Nutella pour le dessert.`,
  },
  {
    icon: <CheckIcon />,
    title: "Une pâte fraîche et légère",
    text: "Des ingrédients frais et une pâte légère, saluée par nos clients.",
  },
  {
    icon: <ClockIcon />,
    title: openEveryDay ? "Ouvert 7 jours sur 7" : "Nos horaires",
    text: hoursSentence.charAt(0).toUpperCase() + hoursSentence.slice(1) + ".",
  },
  {
    icon: <PinIcon />,
    title: "Au cœur de Marseille",
    text: `À 2 minutes à pied de la gare Saint-Charles, métro M1 et M2. ${servicesPhrase(site.services)}.`,
  },
];

export default function Home() {
  const specialites = pizzasIn("stazione");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(restaurantJsonLd())} />

      {/* ——— Hero : l'ardoise de la carte sur toute la largeur */}
      <section className="hero">
        <HeroDoodles />
        <div className="wrap hero__grid">
          <div className="hero__content">
            <p className="hero__where">
              <PinIcon />
              Marseille, à deux pas de la gare Saint-Charles
            </p>
            <h1 className="hero__title">
              Pizzeria
              <br />
              Della Stazione
            </h1>
            <p className="hero__tagline">{site.tagline}</p>
            <p className="hero__text">
              Pizzas, spécialités Stazione, panuozzo et pizzas au Nutella, au {site.address.street}.{" "}
              {servicesPhrase(site.services)}.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--red" href="#carte">
                Voir la carte
              </a>
              <a className="btn btn--ghost" href={`tel:${site.phoneIntl}`}>
                <PhoneIcon />
                {site.phone}
              </a>
            </div>
            {hasOrderLinks && (
              <p className="hero__order">
                <span>Commander en ligne :</span>
                <OrderLinks className="hero__order-link" short />
              </p>
            )}
            <ul className="hero__chips">
              <li>
                <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                  <span className="hero__stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  {site.rating.value} sur {site.rating.count} avis Google
                </a>
              </li>
              <li>
                <ClockIcon />
                {opening.chip}
              </li>
              <li>
                <TruckIcon />
                Livraison gratuite dès {site.freeDeliveryFrom} €
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <a className="stamp" href="#formules" aria-label={`Livraison gratuite dès ${site.freeDeliveryFrom} €`}>
              <svg viewBox="0 0 120 120" className="stamp__ring" aria-hidden="true">
                <defs>
                  <path id="stamp-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
                </defs>
                <text>
                  <textPath href="#stamp-circle" textLength="286" lengthAdjust="spacing">
                    {`LIVRAISON GRATUITE • DÈS ${site.freeDeliveryFrom} € • `.repeat(2)}
                  </textPath>
                </text>
              </svg>
              <span className="stamp__center">
                <TruckIcon />
              </span>
            </a>
            {/* Vraies spécialités Stazione, tirées de la carte de la pizzeria */}
            <div className="hero__boats" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/stazione-gold.webp" alt="" width={549} height={303} fetchPriority="high" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/stazione-special.webp" alt="" width={532} height={304} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/stazione-classique.webp" alt="" width={551} height={303} />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ——— Offres (carte et flyer) */}
      <section id="formules" className="offers" aria-labelledby="formules-t">
        <div className="wrap offers__grid">
          <div className="delivery" data-reveal="zoom">
            <Photo src={SITE_PHOTOS.delivery} alt="Pizza de la maison dans sa boîte de livraison" width={720} height={420} className="delivery__img" />
            <div className="delivery__body">
              <span className="delivery__icon">
                <TruckIcon />
              </span>
              <p className="delivery__title">Livraison gratuite</p>
              <p className="delivery__text">dès {site.freeDeliveryFrom} € de commande</p>
              <a className="btn btn--red" href={`tel:${site.phoneIntl}`}>
                <PhoneIcon />
                {site.phone}
              </a>
              {hasOrderLinks && (
                <p className="delivery__order">
                  Aussi sur <OrderLinks className="delivery__link" short />
                </p>
              )}
            </div>
          </div>

          <div className="board" data-reveal>
            <h2 className="title" id="formules-t">
              Nos formules
            </h2>
            <ul className="board__rows">
              {FORMULES.map((f, i) => (
                <li key={i} className="board__row">
                  <FormulePizzas formule={f} />
                  <span className="board__what">
                    <strong>{f.qty > 0 ? `${f.qty} ${f.title}` : f.title}</strong>
                    {f.detail && <span>{f.detail}</span>}
                  </span>
                  <span className="board__deal">
                    <strong>{f.deal}</strong>
                    {f.dealDetail && <span>{f.dealDetail}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— Votre pizzeria */}
      <section className="section section--white about" aria-labelledby="about-t">
        <div className="wrap">
          <div className="about__intro" data-reveal>
            <h2 className="title" id="about-t">
              Votre pizzeria près de la gare Saint-Charles
            </h2>
            <p>
              Au {site.address.street}, la <strong>Pizzeria Della Stazione</strong> vous accueille {opening.sentence}. Pizzas classiques, traditionnelles et spéciales, et les <strong>spécialités Stazione</strong>, la
              signature de la maison : sur place, à emporter ou en livraison.
            </p>
          </div>
          <ul className="pillars">
            {PILLARS.map((p, i) => (
              <li key={p.title} className="pillar" data-reveal style={{ ["--d" as string]: i }}>
                <span className="pillar__icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Spécialités Stazione */}
      <section id="specialites" className="section" aria-labelledby="specialites-t">
        <div className="wrap special">
          <div className="special__photo special__photo--boats" data-reveal="zoom">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/stazione-classique.webp" alt="Spécialité Stazione Feta" width={551} height={303} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/stazione-legumes.webp" alt="Spécialité Stazione Veggie" width={271} height={145} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/stazione-gold.webp" alt="Spécialité Stazione Gold" width={549} height={303} />
          </div>
          <div>
            <h2 className="title" id="specialites-t" data-reveal>
              Les spécialités Stazione
            </h2>
            <p className="lead" data-reveal>
              Les créations de la maison : la croûte est généreusement fourrée à la mozzarella.
            </p>
            <ul className="special__list" data-reveal>
              {specialites.map((b) => (
                <li key={b.slug}>
                  <Link href={`/pizzas/${b.slug}/`}>
                    <span className="special__name">{b.name}</span>
                    <span className="special__ing">{ingredientLine(b)}</span>
                    <span className="special__price">{formatPrice(b.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <a className="btn btn--red" href="#stazione">
              Voir en photo
            </a>
          </div>
        </div>
      </section>

      {/* ——— Carte */}
      <section id="carte" className="section section--white" style={{ paddingBottom: "5rem" }} aria-labelledby="carte-t">
        <div className="wrap head" style={{ marginBottom: "1.5rem" }}>
          <div>
            <h2 className="title" id="carte-t">
              La carte
            </h2>
            <p className="lead">
              Toutes nos pizzas et nos panuozzo, avec leurs ingrédients et leurs prix.
            </p>
          </div>
        </div>
        <MenuExplorer />
        <p className="wrap carte__note">
          Prix en euros, toutes taxes comprises, service compris.
        </p>
      </section>

      {/* ——— Desserts et boissons */}
      <section id="desserts" className="section" aria-label="Desserts et boissons">
        <div className="wrap">
          {[
            { title: "Desserts", items: DESSERTS },
            { title: "Boissons", items: BOISSONS },
          ].map((group) => (
            <div key={group.title} className="treats">
              <h2 className="cat__title">{group.title}</h2>
              <ul className="treats__grid">
                {group.items.map((d, i) => (
                  <li key={d.name} data-reveal style={{ ["--d" as string]: i % 4 }}>
                    <div className="card treat">
                      {d.photo !== null && (
                        <div className="card__media">
                          <Photo src={d.photo} alt={d.name} width={400} />
                        </div>
                      )}
                      <div className="card__body">
                        <h3 className="card__name">{d.name}</h3>
                        <div className="card__foot">
                          <span className="price">{formatPrice(d.price)}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              {group.title === "Boissons" && group.items.some((d) => ALCOOL.test(d.name)) && (
                <p className="treats__note">
                  L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération. Vente d&apos;alcool
                  interdite aux mineurs.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ——— Avis Google */}
      <section id="avis" className="section section--white" aria-labelledby="avis-t">
        <div className="wrap reviews">
          <div className="reviews__photos" data-reveal="zoom">
            <Photo src={OWNER.devanture} alt="Devanture de la Pizzeria Della Stazione, rue de la Rotonde" width={600} height={800} />
            <Photo src={OWNER.spianata} alt="Pizza de la maison dans sa boîte" width={600} height={800} />
          </div>
          <div>
            <h2 className="title" id="avis-t">
              Ils en parlent mieux que nous
            </h2>
            <div className="score">
              <span className="score__value">{site.rating.value}</span>
              <span>
                <span className="rating__stars" aria-hidden="true">
                  ★★★★★
                </span>
                <br />
                <strong>
                  {site.rating.count} avis sur {site.rating.source}
                </strong>
              </span>
            </div>
            <ul className="quotes" data-reveal>
              {REVIEWS.map((r) => (
                <li key={r.author} className="quote">
                  <blockquote>« {r.text} »</blockquote>
                  <p className="quote__by">
                    {r.author}, avis Google{r.when && ` · ${r.when}`}
                  </p>
                </li>
              ))}
            </ul>
            <p className="reviews__note">
              Extraits d&apos;avis publiés sur Google, recopiés sans modification et choisis par la pizzeria. Ils ne sont
              pas contrôlés par ce site. La note et le nombre d&apos;avis sont ceux affichés par Google.{" "}
              <a href="/mentions-legales/#avis">En savoir plus</a>
            </p>
            <div className="hero__ctas">
              <a className="btn btn--red" href={site.writeReviewUrl} target="_blank" rel="noopener noreferrer">
                Laisser un avis
              </a>
              <a className="btn btn--line" href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                Lire tous les avis
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Infos pratiques */}
      <section id="infos" className="section" aria-labelledby="infos-t">
        <div className="wrap">
          <div className="head">
            <div>
                <h2 className="title" id="infos-t">
                Horaires et accès
              </h2>
            </div>
          </div>
          <div className="infos">
            <div className="info" data-reveal>
              <h3>Horaires</h3>
              <Hours
                days={DAYS.map((d) => ({ day: d, slots: slotsFor(d) }))}
                note={site.openingNote}
              />
            </div>
            <div className="info" data-reveal style={{ ["--d" as string]: 1 }}>
              <h3>Commander</h3>
              <p>Par téléphone, pour emporter ou se faire livrer :</p>
              <a className="info__phone" href={`tel:${site.phoneIntl}`}>
                {site.phone}
              </a>
              {hasOrderLinks && (
                <div className="info__order">
                  <p>Ou en ligne :</p>
                  <div className="info__order-links">
                    <OrderLinks />
                  </div>
                </div>
              )}
              <div className="services">
                {site.services.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <h3 style={{ marginTop: "1.75rem" }}>Adresse</h3>
              <p>{fullAddress}</p>
              <ul className="info__list">
                {site.access.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <a className="btn btn--line" href={site.directionsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon />
                Itinéraire
              </a>
            </div>
            <div className="map" data-reveal style={{ ["--d" as string]: 2 }}>
              <MapConsent
                title="Plan d'accès à la Pizzeria Della Stazione"
                src={`https://www.google.com/maps?q=${encodeURIComponent(`Pizzeria Della Stazione, ${fullAddress}`)}&z=16&output=embed`}
                directionsUrl={site.directionsUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
