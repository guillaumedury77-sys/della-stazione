import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap legal">
      <h1>Cette page n&apos;existe pas</h1>
      <p>Le lien est peut-être ancien. La carte complète est sur la page d&apos;accueil.</p>
      <Link className="btn btn--red" href="/#carte">
        Voir la carte
      </Link>
    </div>
  );
}
