"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Durée d'affichage de chaque message du bandeau. */
const DUREE_MS = 4500;

/**
 * Bandeau des offres, collé en haut de l'écran. Les messages (admin : « Offres et bandeau »)
 * s'affichent l'un après l'autre ; le défilement s'arrête au survol ou quand le bandeau a le focus.
 */
export function Promo({ messages }: { messages: string[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (messages.length < 2 || paused) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % messages.length), DUREE_MS);
    return () => window.clearInterval(id);
  }, [messages.length, paused]);

  if (messages.length === 0) return null;
  return (
    <div
      className="promo"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Link href="/#formules" aria-label={`Nos offres : ${messages.join(". ")}`}>
        <ul className="promo__list" aria-hidden="true">
          {messages.map((m, i) => (
            <li key={m} className="promo__item" aria-hidden={i !== active || undefined}>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </Link>
    </div>
  );
}
