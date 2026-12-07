import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { TLink } from "./Transition";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile } from "../data/content";
import logoBlack from "../assets/logo-lr-black.png";

/*
  Barre de navigation :
  - se cache quand on descend, réapparaît quand on remonte (ScrollTrigger + direction)
  - menu plein écran sur mobile, ouvert/fermé par une timeline GSAP
*/
export default function Navbar() {
  const { pathname } = useLocation();
  const nav = useRef(null);
  const menuTl = useRef(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      // Masquer / afficher selon la direction du scroll
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 120;
          gsap.to(".nav__bar", { yPercent: hide ? -130 : 0, duration: 0.4, ease: "power3.out", overwrite: true });
        },
      });

      // Timeline du menu mobile (créée en pause, jouée/rembobinée au clic)
      menuTl.current = gsap
        .timeline({ paused: true })
        .fromTo(".nav__menu", { yPercent: -100, y: 0 }, { yPercent: 0, duration: 0.7, ease: "power4.inOut" })
        .from(".nav__menu-link span", { yPercent: 110, stagger: 0.06, duration: 0.6 }, "-=0.25");
    },
    { scope: nav }
  );

  const toggle = (state = !open) => {
    setOpen(state);
    if (state) menuTl.current.play();
    else menuTl.current.reverse();
  };

  return (
    <header className={`nav ${open ? "is-open" : ""}`} ref={nav}>
      <div className="nav__bar">
        <TLink to="/" className="nav__logo" aria-label={`${profile.name} — accueil`}>
          <img src={logoBlack} alt="" width="44" height="42" />
        </TLink>

        <nav className="nav__links" aria-label="Navigation principale">
          {navLinks.map((l) => (
            <TLink key={l.to} to={l.to} className={`nav__link ${pathname === l.to ? "is-active" : ""}`}>
              {l.label}
            </TLink>
          ))}
        </nav>

        <ThemeToggle />

        <TLink to="/contact" className="btn btn--dark btn--sm nav__cta">
          Me contacter
        </TLink>

        <button
          className="nav__burger"
          onClick={() => toggle()}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="nav__menu" aria-hidden={!open}>
        {navLinks.map((l, i) => (
          <TLink key={l.to} to={l.to} className="nav__menu-link" onClick={() => toggle(false)} tabIndex={open ? 0 : -1}>
            <span>
              <small>0{i + 1}</small> {l.label}
            </span>
          </TLink>
        ))}
      </div>
    </header>
  );
}
