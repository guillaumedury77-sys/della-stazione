import Link from "next/link";
import { formatTime, fullAddress, openingGroups, site } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Logo asLink={false} />
            <p style={{ marginTop: "1rem" }}>{fullAddress}</p>
            <p>
              <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
            </p>
          </div>
          <div>
            <h3>Horaires</h3>
            <ul>
              {openingGroups().map((g) => (
                <li key={g.label}>
                  {g.label} : {g.slot ? `${formatTime(g.slot.opens)} – ${formatTime(g.slot.closes)}` : "fermé"}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Liens</h3>
            <ul>
              <li>
                <Link href="/#carte">La carte</Link>
              </li>
              <li>
                <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                  Avis Google
                </a>
              </li>
              {site.instagram && (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              )}
              <li>
                <Link href="/mentions-legales/">Mentions légales</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer__legal">
          Prix TTC en euros. Photos non contractuelles. L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer
          avec modération.
        </p>
      </div>
    </footer>
  );
}
