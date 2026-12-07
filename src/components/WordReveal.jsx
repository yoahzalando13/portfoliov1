import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

/*
  Texte révélé mot par mot, piloté par le scroll (section épinglée).
  Chaque mot passe par 3 états :
    1. invisible
    2. bloc gris (comme un « squelette » de chargement)
    3. le bloc disparaît et le mot apparaît
       (les mots-clés gardent un fond coloré en pastille)
  pin: true fixe la section pendant que l'on scrolle ;
  scrub relie la progression de la timeline à la position du scroll.
*/

const clean = (w) => w.toLowerCase().replace(/[^\p{L}]/gu, "");

export default function WordReveal({ paragraphs, keywords = {} }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const words = gsap.utils.toArray(".wr-word", ref.current);
      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 0.12 },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${words.length * 28}`, // ≈ 28 px de scroll par mot
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      words.forEach((word, i) => {
        const t = i * 0.08;
        const keyColor = word.dataset.color;
        tl.to(word, { autoAlpha: 1 }, t)
          .to(word, { backgroundColor: keyColor || "rgba(222, 222, 222, 0)" }, t + 0.12)
          .to(word.firstChild, { autoAlpha: 1 }, t + 0.12);
      });
    },
    { scope: ref }
  );

  return (
    <section className="word-reveal" ref={ref}>
      <div className="word-reveal__inner container">
        <span className="eyebrow">Ma philosophie</span>
        {paragraphs.map((p, pi) => (
          <p className="word-reveal__p" key={pi}>
            {p.split(" ").map((w, wi) => {
              const color = keywords[clean(w)];
              return (
                <span key={wi} className={`wr-word${color ? " is-key" : ""}`} data-color={color}>
                  <span className="wr-text">{w}</span>
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </section>
  );
}
