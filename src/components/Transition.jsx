import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { useLenis } from "./SmoothScroll";
import { navLinks, profile } from "../data/content";
import logoFullWhite from "../assets/logo-full-white.png";

/*
  Transition de page en 2 temps :
    1. clic sur un lien -> les panneaux montent et COUVRENT l'écran
    2. on change de route (l'écran est caché) -> les panneaux continuent
       vers le haut et DÉCOUVRENT la nouvelle page.
  Au premier chargement, les panneaux couvrent déjà l'écran (CSS) : ils
  servent d'écran d'intro avec le nom.
*/

// État partagé hors de React : lu par les pages pour décaler leur animation d'entrée
export const transitionState = { active: true, revealing: false };

// Délai à appliquer aux animations d'entrée d'une page
export const getEnterDelay = () => (transitionState.active ? 0.85 : 0.15);

const TransitionContext = createContext({ go: () => {} });

const PANELS = 4;

export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const lenis = useLenis();
  const overlay = useRef(null);
  const label = useRef(null);
  // null = écran d'intro (logo), sinon nom de la page de destination
  const [text, setText] = useState(null);

  // On garde toujours la dernière instance de Lenis sous la main
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const panels = () => overlay.current.querySelectorAll(".transition__panel");

  // Remet le scroll à 0 pour le navigateur ET pour Lenis (sinon Lenis
  // garde l'ancienne position en mémoire et la page « saute » au prochain scroll)
  const resetScroll = useCallback(() => {
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.update();
  }, []);

  // Étape 2 : découvrir la page
  const reveal = useCallback(() => {
    if (!transitionState.active || transitionState.revealing) return;
    transitionState.revealing = true;
    gsap
      .timeline({
        onComplete: () => {
          transitionState.active = false;
          transitionState.revealing = false;
          gsap.set(overlay.current, { autoAlpha: 0 });
        },
      })
      .to(label.current, { yPercent: -110, duration: 0.45, delay: 0.25, ease: "power3.in" })
      .to(panels(), { yPercent: -100, duration: 0.8, stagger: 0.07, ease: "power4.inOut" }, "-=0.1");
  }, []);

  // Étape 1 : couvrir l'écran puis changer de page
  const go = useCallback(
    (to) => {
      if (transitionState.active || to === location.pathname) return;
      transitionState.active = true;
      setText(navLinks.find((l) => l.to === to)?.label ?? "");
      gsap
        .timeline({
          // L'écran est couvert : on remonte en haut AVANT de changer de page
          onComplete: () => {
            resetScroll();
            navigate(to);
          },
        })
        .set(overlay.current, { autoAlpha: 1 })
        .fromTo(panels(), { yPercent: 100 }, { yPercent: 0, duration: 0.7, stagger: 0.07, ease: "power4.inOut" })
        .fromTo(label.current, { yPercent: 110 }, { yPercent: 0, duration: 0.45 }, "-=0.25");
    },
    [location.pathname, navigate, resetScroll]
  );

  // À chaque changement de route : retour en haut, recalcul des déclencheurs, puis découverte.
  // (Les animations de la nouvelle page ont déjà été créées : les effets des enfants
  //  s'exécutent avant ceux du parent.)
  useLayoutEffect(() => {
    resetScroll();
    ScrollTrigger.refresh();
    resetScroll();
    if (transitionState.active) {
      // On attend les polices pour que le texte découpé (SplitText) soit juste
      (document.fonts?.ready ?? Promise.resolve()).then(reveal);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <TransitionContext.Provider value={{ go }}>
      {children}
      <div className="transition" ref={overlay} aria-hidden="true">
        {Array.from({ length: PANELS }, (_, i) => (
          <div className="transition__panel" key={i} />
        ))}
        <div className="transition__label">
          <div className="transition__mask">
            <span ref={label}>
              {text ?? <img className="transition__logo" src={logoFullWhite} alt={profile.name} />}
            </span>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export const useTransition = () => useContext(TransitionContext);

// Lien qui passe par la transition (garde le Ctrl+clic / nouvel onglet)
export function TLink({ to, children, onClick, ...rest }) {
  const { go } = useTransition();
  return (
    <Link
      to={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
