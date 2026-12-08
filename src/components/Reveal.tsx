"use client";

import { useEffect } from "react";

/**
 * Apparition douce des éléments marqués `data-reveal` quand ils entrent à l'écran.
 * Sans JavaScript, ou si l'utilisateur a réduit les animations, tout reste visible.
 * Les éléments ajoutés plus tard (filtre végétarien) sont pris en charge.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    (window as Window & { __reveal?: boolean }).__reveal = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("reveal-on");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const watch = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
