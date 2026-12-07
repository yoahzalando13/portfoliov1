import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";

// Le contexte permet aux autres composants d'accéder à Lenis
// (ex. : bouton « retour en haut », remise à zéro du scroll entre les pages).
const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    // On respecte le réglage « réduire les animations » du système
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.1, smoothWheel: true });

    // 1. À chaque scroll de Lenis, ScrollTrigger recalcule ses déclencheurs
    instance.on("scroll", ScrollTrigger.update);

    // 2. Lenis est piloté par l'horloge de GSAP : une seule boucle d'animation
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    // Une fois les polices chargées, la hauteur des textes change :
    // on recalcule toutes les positions de ScrollTrigger.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
