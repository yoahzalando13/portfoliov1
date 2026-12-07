import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/*
  Curseur personnalisé : un rond qui suit la souris avec un léger retard.
  - gsap.quickTo crée une fonction ultra-rapide pour animer x/y en continu.
  - Le rond extérieur est déplacé par GSAP, le rond intérieur est agrandi
    par le CSS (.is-hover) : on ne mélange jamais les deux sur le même élément.
  - Ajoutez data-cursor="Voir" sur un élément pour afficher un texte dans le curseur.
*/
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    // Pas de curseur personnalisé sur les écrans tactiles
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    const labelEl = el.querySelector(".cursor__label");
    gsap.set(el, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e) => {
      el.classList.add("is-visible");
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e) => {
      const target = e.target.closest("a, button, label, input, textarea, [data-cursor]");
      const text = target?.dataset.cursor ?? "";
      el.classList.toggle("is-hover", !!target);
      el.classList.toggle("has-label", !!text);
      labelEl.textContent = text;
    };
    const leave = () => el.classList.remove("is-visible");

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <div className="cursor__dot">
        <span className="cursor__label" />
      </div>
    </div>
  );
}
