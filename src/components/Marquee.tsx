import { FORMULES } from "@/data/menu";
import { openingHeadline, site } from "@/data/site";

/** Bandeau défilant : uniquement des informations réelles, reprises de l'admin (offres, horaires, adresse). */
const formule = FORMULES[0];
const ITEMS = [
  site.freeDeliveryFrom > 0 ? `Livraison gratuite dès ${site.freeDeliveryFrom} €` : "",
  formule
    ? `${formule.qty > 0 ? `${formule.qty} ${formule.title}` : formule.title}${/€/.test(formule.deal) ? " pour " : ", "}${formule.deal}`
    : "",
  "Spécialités Stazione",
  openingHeadline().marquee,
  "À emporter ou en livraison",
  `${site.address.street}, ${site.address.city}`,
].filter(Boolean);

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t}>
          <span>{t}</span>
          <svg viewBox="0 0 10 10" aria-hidden="true">
            <path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5 3.6 3.6Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-clip">
      <div className="marquee">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
