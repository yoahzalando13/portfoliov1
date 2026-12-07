import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import SplitHeading from "../components/SplitHeading";
import Reveal from "../components/Reveal";
import { skillCategories, skillLevels, skillTags } from "../data/content";

export default function Skills() {
  const page = useRef(null);

  useGSAP(
    () => {
      // 1. Défilement HORIZONTAL : on épingle la section et on déplace la piste vers la gauche
      const track = page.current.querySelector(".hscroll__track");
      const distance = () => track.scrollWidth - window.innerWidth;

      const horizontal = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ".hscroll",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true, // recalcule la distance si la fenêtre change de taille
        },
      });

      // Le contenu de chaque panneau apparaît quand le panneau entre à l'écran.
      // containerAnimation : le déclencheur suit le défilement horizontal, pas vertical.
      gsap.utils.toArray(".skill-panel").forEach((panel) => {
        gsap.from(panel.querySelectorAll("li"), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.6,
          scrollTrigger: {
            trigger: panel,
            containerAnimation: horizontal,
            start: "left 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // 2. Barres de niveau : elles se remplissent (scaleX) à partir de 0 défini dans le CSS
      gsap.to(".bar__fill", {
        scaleX: (i, el) => el.dataset.level / 100,
        duration: 1.4,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".bars", start: "top 80%", once: true },
      });
    },
    { scope: page }
  );

  return (
    <div ref={page}>
      <section className="page-hero container">
        <Reveal onLoad><span className="eyebrow">Compétences</span></Reveal>
        <SplitHeading as="h1" scroll={false} className="page-title">
          Une boîte à outils pensée pour le <span className="accent">mouvement</span>.
        </SplitHeading>
        <Reveal onLoad delay={0.4}>
          <p className="lead">Continuez à défiler : la section suivante avance de côté.</p>
        </Reveal>
      </section>

      {/* ---------- DÉFILEMENT HORIZONTAL ---------- */}
      <section className="hscroll">
        <div className="hscroll__track">
          <div className="hscroll__intro">
            <span className="eyebrow">5 domaines</span>
            <h2 className="h2">Ce que je sais faire</h2>
            <p>→</p>
          </div>
          {skillCategories.map((c, i) => (
            <article className="skill-panel" key={c.title} style={{ "--panel": c.color, "--panel-ink": c.ink }}>
              <span className="skill-panel__num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <ul>
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- BARRES DE NIVEAU ---------- */}
      <section className="section container skills-grid">
        <div>
          <SplitHeading className="h2">Niveau de maîtrise</SplitHeading>
          <Reveal>
            <p className="lead lead--muted">
              Une estimation honnête, mise à jour à chaque nouveau projet.
            </p>
          </Reveal>
        </div>
        <div className="bars">
          {skillLevels.map((s) => (
            <div className="bar" key={s.name}>
              <div className="bar__head">
                <span>{s.name}</span>
                <span>{s.level}%</span>
              </div>
              <div className="bar__track">
                <div className="bar__fill" data-level={s.level} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- COLONNES DE TAGS (marquees verticaux en CSS) ---------- */}
      <section className="section container">
        <SplitHeading className="h2 center">Et tout ce qui va avec</SplitHeading>
        <div className="vmarquees">
          {skillTags.map((col, i) => (
            <div className={`vmarquee ${i % 2 ? "vmarquee--reverse" : ""}`} key={i}>
              <div className="vmarquee__track">
                {[...col, ...col].map((t, j) => (
                  <span className="vtag" key={j} aria-hidden={j >= col.length || undefined}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
