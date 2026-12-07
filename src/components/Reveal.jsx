import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { getEnterDelay } from "./Transition";

/*
  Fait apparaître les enfants directs (ou ceux qui correspondent à `selector`)
  en montant légèrement, l'un après l'autre (stagger), quand le bloc entre à l'écran.
  onLoad = true : l'animation part au chargement de la page plutôt qu'au scroll.
*/
export default function Reveal({
  as: Tag = "div",
  children,
  className = "",
  selector = ":scope > *",
  y = 60,
  stagger = 0.1,
  start = "top 85%",
  onLoad = false,
  delay = 0,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const items = ref.current.querySelectorAll(selector);
      gsap.from(items, {
        y,
        autoAlpha: 0,
        stagger,
        duration: 1,
        delay: onLoad ? getEnterDelay() + delay : delay,
        scrollTrigger: onLoad ? undefined : { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
