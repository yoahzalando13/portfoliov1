import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import SplitHeading from "../components/SplitHeading";
import Reveal from "../components/Reveal";
import LogoMarquee from "../components/LogoMarquee";
import WordReveal from "../components/WordReveal";
import Showcase from "../components/Showcase";
import Magnetic from "../components/Magnetic";
import ServiceRing from "../components/ServiceRing";
import { TLink, getEnterDelay } from "../components/Transition";
import { Arrow, Flower, Sparkle } from "../components/Shapes";
import { manifesto, profile, projects, services, techLogos } from "../data/content";
import logoRed from "../assets/logo-lr-red.png";

export default function Home() {
  const hero = useRef(null);

  useGSAP(
    () => {
      const delay = getEnterDelay();
      // Le carrousel 3D arrive en grandissant (on anime le conteneur .ring,
      // pas .ring__inner dont la rotation est gérée par le CSS)
      gsap.from(".ring", { autoAlpha: 0, scale: 0.6, y: 80, duration: 1.4, ease: "power4.out", delay: delay + 0.5 });
      gsap.from(".hero__shape", { scale: 0, rotation: -90, stagger: 0.15, duration: 1, ease: "back.out(2)", delay: delay + 0.8 });

      // Le monogramme en fond : apparition douce, puis il tourne et grossit au scroll
      gsap.from(".hero__mono", { autoAlpha: 0, scale: 0.8, duration: 1.6, delay });
      gsap.to(".hero__mono", {
        rotation: 8,
        scale: 1.15,
        yPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Parallaxe : les cartes remontent un peu plus vite que le scroll
      gsap.to(".hero__cards", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: hero }
  );

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" ref={hero}>
        {/* Le logo sert de fond au hero (filigrane) */}
        <img className="hero__mono" src={logoRed} alt="" aria-hidden="true" />
        <div className="hero__shape hero__shape--1"><Sparkle size={56} /></div>
        <div className="hero__shape hero__shape--2"><Flower size={64} color="#E3122C" /></div>

        <div className="container hero__content">
          <Reveal onLoad className="hero__badge-wrap">
            <span className="badge">
              <span className="badge__dot" /> {profile.available}
            </span>
          </Reveal>

          <SplitHeading as="h1" scroll={false} className="hero__title">
            <span className="accent">L'excellence n'est pas une option</span> c'est mon signature.
          </SplitHeading>

          <Reveal onLoad delay={0.4} className="hero__sub-wrap">
            <p className="hero__sub">
              {profile.name} — {profile.role}. Createur de site responsive, application mobile, logiciel.
            </p>
            <div className="hero__actions">
              <Magnetic>
                <TLink to="/projects" className="btn btn--green">Voir mes projets</TLink>
              </Magnetic>
              <Magnetic>
                <TLink to="/contact" className="btn btn--light">
                  Travaillons ensemble <Arrow />
                </TLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <div className="hero__cards container">
          <ServiceRing items={services} />
          <span className="hero__seal" aria-hidden="true">Ce que je fais ✦</span>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <section className="section section--tight">
        <p className="center eyebrow">Les outils que j'utilise au quotidien</p>
        <LogoMarquee logos={techLogos} speed={45} />
        <LogoMarquee logos={[...techLogos].reverse()} speed={45} reverse />
      </section>

      {/* ---------- TEXTE RÉVÉLÉ MOT PAR MOT ---------- */}
      <WordReveal paragraphs={manifesto.paragraphs} keywords={manifesto.keywords} />

      {/* ---------- SHOWCASE ---------- */}
      <Showcase />

      {/* ---------- PROJETS EN AVANT ---------- */}
      <section className="section container">
        <div className="section__head">
          <SplitHeading className="h2">Projets sélectionnés</SplitHeading>
          <TLink to="/projects" className="link-arrow">Tous les projets <Arrow /></TLink>
        </div>
        <Reveal className="featured">
          {projects.slice(0, 3).map((p) => (
            <TLink to="/projects" key={p.id} className="featured__card" data-cursor="Voir">
              <div className="featured__visual" style={{ "--c1": p.visual[0], "--c2": p.visual[1] }}>
                <span className="mock__sticker">{p.sticker}</span>
              </div>
              <div className="featured__meta">
                <h3>{p.title}</h3>
                <span>{p.year}</span>
              </div>
              <p>{p.subtitle}</p>
            </TLink>
          ))}
        </Reveal>
      </section>

      {/* ---------- APPEL À L'ACTION ---------- */}
      <section className="cta">
        <div className="container cta__inner">
          <SplitHeading className="cta__title">Une idée ? Donnons-lui du mouvement.</SplitHeading>
          <Reveal>
            <Magnetic strength={0.5}>
              <TLink to="/contact" className="btn btn--green btn--lg">Démarrer un projet</TLink>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
