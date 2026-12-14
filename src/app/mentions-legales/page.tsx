import type { Metadata } from "next";
import { fullAddress, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  robots: { index: false },
};

/**
 * Mentions légales (LCEN, art. 1-1 et 6 III), confidentialité et cookies (RGPD, loi Informatique et Libertés art. 82),
 * avis en ligne (Code de la consommation, L111-7-2 et D111-16 s.), alcool (Code de la santé publique, L3323-4).
 * Les champs surlignés sont à compléter avec les informations fournies par la pizzeria (voir A-FOURNIR.md).
 */
const Todo = ({ children }: { children: React.ReactNode }) => <span className="todo">{children}</span>;

export default function MentionsLegales() {
  return (
    <div className="wrap legal">
      <h1>Mentions légales et confidentialité</h1>
      <p>
        Informations publiées en application de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
        l&apos;économie numérique (LCEN). Dernière mise à jour : <Todo>date de mise en ligne</Todo>.
      </p>

      <h2 id="editeur">Éditeur du site</h2>
      <p>
        Le site {site.url.replace("https://", "")} est édité par :
        <br />
        <Todo>Raison sociale</Todo>, <Todo>forme juridique (SARL, SAS, entreprise individuelle…)</Todo> au capital de{" "}
        <Todo>montant</Todo> €, exploitant l&apos;enseigne {site.name}
        <br />
        Siège social : <Todo>adresse du siège, si elle diffère de</Todo> {fullAddress}
        <br />
        Immatriculée au RCS de <Todo>ville</Todo> sous le numéro <Todo>numéro RCS / SIREN</Todo>
        <br />
        Numéro de TVA intracommunautaire : <Todo>numéro de TVA</Todo>
        <br />
        Téléphone : {site.phone}
        <br />
        E-mail : <Todo>adresse e-mail de contact</Todo>
        <br />
        Activité : pizzeria, sur place, à emporter et en livraison.
      </p>

      <h2 id="directeur">Directeur de la publication</h2>
      <p>
        <Todo>Prénom et nom du gérant</Todo>, en qualité de <Todo>gérant / président</Todo>.
      </p>

      <h2 id="hebergeur">Hébergement</h2>
      <p>
        Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. Téléphone : +1 888 993 5273.
        <br />
        Le contenu de la carte (pizzas, prix, horaires) est géré avec le service Sanity (sanity.io).
      </p>

      <h2 id="conception">Conception et réalisation</h2>
      <p>Guillaume Dury.</p>

      <h2 id="propriete">Propriété intellectuelle</h2>
      <p>
        Les textes, le logo et les photographies du restaurant sont la propriété de {site.name}. Certaines photos
        d&apos;illustration proviennent de la banque d&apos;images Pexels et sont utilisées selon sa licence. Toute
        reproduction sans autorisation est interdite.
      </p>

      <h2 id="responsabilite">Responsabilité</h2>
      <p>
        Les informations du site (carte, prix, horaires, photos) sont données à titre indicatif et mises à jour
        régulièrement ; une erreur ou une modification récente reste possible. Les liens vers d&apos;autres sites
        (Google, plateformes de livraison) n&apos;engagent pas la responsabilité de l&apos;éditeur.
      </p>

      <h2 id="donnees">Données personnelles</h2>
      <p>
        Ce site ne comporte ni formulaire, ni compte client, ni outil de mesure d&apos;audience. Il ne collecte donc
        aucune donnée personnelle vous concernant.
      </p>
      <p>
        Comme tout hébergeur, Cloudflare traite des données techniques de connexion (adresse IP, type de navigateur)
        pour afficher le site et le protéger contre les attaques. Ces données ne sont pas utilisées par la pizzeria.
      </p>
      <p>
        Les boutons « Appeler » ouvrent l&apos;application téléphone de votre appareil ; les liens vers Google (avis,
        itinéraire) vous font quitter le site et relèvent des règles de confidentialité de Google.
      </p>
      <p>
        Vous pouvez exercer vos droits (accès, rectification, effacement, opposition) en écrivant à l&apos;adresse de
        l&apos;éditeur ci-dessus, et introduire une réclamation auprès de la CNIL (www.cnil.fr).
      </p>

      <h2 id="cookies">Cookies</h2>
      <p>
        Le site ne dépose lui-même aucun cookie. Le plan d&apos;accès est fourni par Google Maps, qui peut déposer des
        cookies : il n&apos;est donc chargé que si vous cliquez sur « Afficher le plan ». Sans ce clic, aucune
        information n&apos;est transmise à Google. Ce choix n&apos;est pas mémorisé : le plan est à nouveau masqué à
        votre prochaine visite.
      </p>

      <h2 id="avis">Avis clients</h2>
      <p>
        Les avis affichés sont des extraits d&apos;avis publiés par des clients sur la fiche Google de la pizzeria. Ils
        sont recopiés sans modification et choisis par la pizzeria ; ce site n&apos;effectue aucun contrôle sur leur
        authenticité. La date de l&apos;expérience indiquée est celle donnée par Google. La note moyenne et le nombre
        d&apos;avis sont ceux de Google, mis à jour automatiquement. L&apos;ensemble des avis, positifs comme négatifs,
        est consultable sur Google.
      </p>

      <h2 id="prix">Prix, allergènes et alcool</h2>
      <p>
        Les prix sont indiqués en euros, toutes taxes comprises, service compris. Ils sont donnés à titre indicatif : en
        cas d&apos;écart, les prix affichés au restaurant font foi.
      </p>
      <p>
        La liste des allergènes présents dans chaque pizza est disponible sur demande au restaurant ou par téléphone.
      </p>
      <p>
        L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération. La vente d&apos;alcool aux
        mineurs est interdite.
      </p>

      <h2 id="droit">Droit applicable</h2>
      <p>Le présent site et ses mentions sont soumis au droit français.</p>
    </div>
  );
}
