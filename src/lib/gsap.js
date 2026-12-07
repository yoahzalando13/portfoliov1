// Point d'entrée UNIQUE pour GSAP : on enregistre les plugins une seule fois
// et tous les composants importent depuis ce fichier.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Valeurs par défaut de toutes les animations
gsap.defaults({ ease: "power3.out", duration: 1 });

export { gsap, ScrollTrigger, SplitText, useGSAP };
