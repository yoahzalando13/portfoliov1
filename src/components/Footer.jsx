import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { useLenis } from "./SmoothScroll";
import { TLink } from "./Transition";
import { navLinks, profile } from "../data/content";

export default function Footer() {
  const ref = useRef(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      // Le grand nom monte légèrement quand on arrive en bas (effet de parallaxe)
      gsap.from(".footer__name", {
        yPercent: 60,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: ref }
  );

  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="footer" ref={ref}>
      <div className="container footer__top">
        <div>
          <p className="footer__label">Un projet en tête ?</p>
          <a className="footer__email" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <nav className="footer__nav" aria-label="Pied de page">
          {navLinks.map((l) => (
            <TLink key={l.to} to={l.to} className="u-link">{l.label}</TLink>
          ))}
        </nav>
        <div className="footer__nav">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="u-link">{s.label}</a>
          ))}
        </div>
      </div>

      <div className="footer__name-wrap" aria-hidden="true">
        <div className="footer__name">{profile.name}</div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name}. Fait avec React & GSAP.</span>
        <button className="footer__top-btn" onClick={toTop}>
          Retour en haut ↑
        </button>
      </div>
    </footer>
  );
}
