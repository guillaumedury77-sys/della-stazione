import Link from "next/link";
import { site } from "@/data/site";
import { PhoneIcon } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  return (
    <>
      {site.promo && (
      <p className="promo">
        <Link href="/#formules">{site.promo}</Link>
      </p>
      )}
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
