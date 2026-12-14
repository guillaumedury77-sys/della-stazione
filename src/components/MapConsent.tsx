"use client";

import { useState } from "react";

/**
 * Plan Google Maps chargé seulement à la demande du visiteur.
 * Le plan intégré de Google peut déposer des cookies : sans action du visiteur, rien n'est chargé depuis Google
 * (recommandation CNIL sur les traceurs : pas de dépôt avant consentement).
 */
export function MapConsent({ src, title, directionsUrl }: { src: string; title: string; directionsUrl: string }) {
  const [shown, setShown] = useState(false);

  if (shown) return <iframe title={title} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;

  return (
    <div className="map__consent">
      <h3 className="map__consent-title">Plan d&apos;accès</h3>
      <p>
        Le plan est fourni par Google Maps, qui peut déposer des cookies sur votre appareil. Il ne s&apos;affiche que si
        vous le demandez.{" "}
        <a href="/mentions-legales/#cookies">En savoir plus</a>
      </p>
      <div className="map__consent-actions">
        <button type="button" className="btn btn--red" onClick={() => setShown(true)}>
          Afficher le plan
        </button>
        <a className="btn btn--line" href={directionsUrl} target="_blank" rel="noopener noreferrer">
          Itinéraire dans Google Maps
        </a>
      </div>
    </div>
  );
}
