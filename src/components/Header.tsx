import Link from "next/link";
import { site } from "@/data/site";
import { PhoneIcon } from "./Icons";
import { Logo } from "./Logo";
import { Promo } from "./Promo";

export function Header() {
  return (
    <>
      <Promo messages={site.bandeau} />
      <header className="header">
        <div className="wrap header__inner">
          <Logo />
          <nav className="nav" aria-label="Navigation principale">
            <Link href="/#carte">La carte</Link>
            <Link href="/#specialites">Spécialités Stazione</Link>
            <Link href="/#formules">Formules</Link>
            <Link href="/#infos">Horaires et accès</Link>
            <a className="btn btn--red" href={`tel:${site.phoneIntl}`}>
              <PhoneIcon />
              {site.phone}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
