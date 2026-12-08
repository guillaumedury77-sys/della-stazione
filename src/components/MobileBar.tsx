import { site } from "@/data/site";
import { PhoneIcon, PinIcon } from "./Icons";

/** Actions fixes en bas d'écran sur mobile. */
export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a className="btn btn--line" href={site.directionsUrl} target="_blank" rel="noopener noreferrer">
        <PinIcon />
        Itinéraire
      </a>
      <a className="btn btn--green" href={`tel:${site.phoneIntl}`}>
        <PhoneIcon />
        Commander
      </a>
    </div>
  );
}
