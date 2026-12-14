"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, isVegetarian, pizzasIn } from "@/data/menu";
import { LeafIcon } from "./Icons";
import { PizzaCard } from "./PizzaCard";

/** Familles qui ont au moins une recette en ligne (une famille vide dans l'admin n'apparaît pas). */
const FAMILLES = CATEGORIES.filter((c) => pizzasIn(c.id).length > 0);

/** Carte complète : onglets collants par famille, filtre végétarien, grille de cartes photo. */
export function MenuExplorer() {
  const [vegOnly, setVegOnly] = useState(false);
  const [active, setActive] = useState<string>(FAMILLES[0]?.id ?? "");

  useEffect(() => {
    const els = FAMILLES.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-150px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="tabs-bar">
        <div className="wrap tabs-bar__inner">
          <ul className="tabs" aria-label="Familles de la carte">
            {FAMILLES.map((c) => (
              <li key={c.id}>
                <a className="tab" href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="veg-toggle"
            aria-pressed={vegOnly}
            onClick={() => setVegOnly((v) => !v)}
          >
            <LeafIcon />
            Végétariennes
          </button>
        </div>
      </div>

      <div className="wrap">
        {FAMILLES.map((cat) => {
          const list = pizzasIn(cat.id).filter((p) => !vegOnly || isVegetarian(p));
          return (
            <section key={cat.id} id={cat.id} className="cat" aria-labelledby={`${cat.id}-t`}>
              <div className="cat__head">
                <h2 className="cat__title" id={`${cat.id}-t`}>
                  {cat.name}
                </h2>
                {cat.intro && <p className="cat__intro">{cat.intro}</p>}
              </div>
              {list.length === 0 ? (
                <p className="empty">Aucune recette végétarienne dans cette famille.</p>
              ) : (
                <ul className="grid">
                  {list.map((p, i) => (
                    <li key={p.slug} data-reveal style={{ ["--d" as string]: i % 4 }}>
                      <PizzaCard pizza={p} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
