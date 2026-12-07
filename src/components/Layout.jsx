import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cursor from "./Cursor";

export default function Layout({ children }) {
  const progress = useRef(null);

  useGSAP(() => {
    // Barre de progression du scroll en haut de l'écran
    gsap.to(progress.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Cursor />
    </>
  );
}
