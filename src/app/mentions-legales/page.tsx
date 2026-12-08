import type { Metadata } from "next";
import { fullAddress, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

/** Les champs surlignés sont à compléter avec les informations fournies par la pizzeria. */
const Todo = ({ children }: { children: React.ReactNode }) => <span className="todo">{children}</span>;

export default function MentionsLegales() {
  return (
    <div className="wrap legal">
      <h1>Mentions légales</h1>

      <h2>Éditeur du site</h2>
      <p>
        {site.name}, <Todo>forme juridique et raison sociale</Todo>
        <br />
        {fullAddress}
        <br />
        Téléphone : {site.phone}
        <br />
        SIRET : <Todo>numéro SIRET</Todo>
        <br />
        Directeur de la publication : <Todo>nom du gérant</Todo>
      </p>

      <h2>Hébergement</h2>
      <p>
        <Todo>Nom, adresse et téléphone de l&apos;hébergeur (par exemple Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis)</Todo>
      </p>

      <h2>Données personnelles</h2>
      <p>
        Ce site ne collecte aucune donnée personnelle et ne dépose lui-même aucun cookie. Le plan intégré, fourni par
        Google Maps, peut en déposer selon les conditions de Google.
      </p>

      <h2>Crédits</h2>
      <p>Conception et réalisation : Guillaume Dury.</p>
    </div>
  );
}
