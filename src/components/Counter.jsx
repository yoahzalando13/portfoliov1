import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

// Compteur qui défile de 0 jusqu'à `value` quand il entre à l'écran.
export default function Counter({ value, suffix = "" }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      gsap.to(counter, {
        v: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        onUpdate: () => {
          ref.current.textContent = `${Math.round(counter.v)}${suffix}`;
        },
      });
    },
    { scope: ref }
  );

  return <span ref={ref}>0{suffix}</span>;
}
