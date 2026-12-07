import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { getEnterDelay } from "./Transition";

/*
  Titre révélé ligne par ligne (effet « hero » de jsmastery).
  - SplitText découpe le texte en lignes.
  - mask: "lines" entoure chaque ligne d'un conteneur overflow: clip.
  - Chaque ligne part de yPercent: 110 (cachée sous son masque) et remonte.
  - autoSplit: true redécoupe automatiquement si la police ou la largeur change.

  Props :
    as      balise HTML (h1, h2…)
    scroll  true  = l'animation se lance quand le titre entre dans l'écran
            false = l'animation se lance au chargement de la page (titres du haut)
    delay   délai supplémentaire en secondes
*/
export default function SplitHeading({ as: Tag = "h2", children, className = "", scroll = true, delay = 0 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
            delay: scroll ? delay : getEnterDelay() + delay,
            scrollTrigger: scroll ? { trigger: ref.current, start: "top 88%", once: true } : undefined,
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`split ${className}`}>
      {children}
    </Tag>
  );
}
