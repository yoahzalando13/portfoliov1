import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { Diamond, Flower, Hourglass, Sparkle } from './Shapes';
import logoRed from '../assets/logo-lr-red.png';

/*
  Équivalent du « showreel » de jsmastery : un grand panneau qui part
  réduit (scale .7 dans le CSS, avec des coins arrondis) et grandit jusqu'à
  remplir l'écran pendant que la section est épinglée.
  Les autocollants apparaissent ensuite avec un petit rebond.
*/
export default function Showcase() {
    const ref = useRef(null);

    useGSAP(
        () => {
            gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top top',
                    end: '+=1600',
                    pin: true,
                    scrub: 1,
                },
            })
                .to('.showcase__panel', { scale: 1, borderRadius: 0, duration: 1 })
                .fromTo(
                    '.showcase__mono',
                    { scale: 1.4, rotation: -12 },
                    { scale: 1, rotation: 0, duration: 1 },
                    0,
                )
                .from(
                    '.showcase__word',
                    { yPercent: 120, stagger: 0.12, duration: 0.5, ease: 'power3.out' },
                    0.25,
                )
                .from(
                    '.showcase__sticker',
                    {
                        scale: 0,
                        rotation: (i) => (i % 2 ? 40 : -40),
                        stagger: 0.08,
                        duration: 0.4,
                        ease: 'back.out(2)',
                    },
                    0.5,
                );
        },
        { scope: ref },
    );

    return (
        <section className="showcase" ref={ref}>
            <div className="showcase__panel">
                <div className="showcase__grid" aria-hidden="true" />
                <img className="showcase__mono" src={logoRed} alt="" aria-hidden="true" />
                <p className="showcase__eyebrow">Portfolio — 2026</p>
                <h2 className="showcase__title">
                    <span className="showcase__line">
                        <span className="showcase__word showcase__word--pill">Voici</span>
                    </span>
                    <span className="showcase__line">
                        <span className="showcase__word">Mes projets</span>
                    </span>
                </h2>

                <span className="showcase__sticker showcase__sticker--a">Scroll</span>
                <span className="showcase__sticker showcase__sticker--b">down</span>
                <div className="showcase__sticker showcase__shape--1">
                    <Diamond size={110} from="#FF5A6A" to="#B00E22" />
                </div>
                <div className="showcase__sticker showcase__shape--2">
                    <Hourglass size={100} color="#E3122C" />
                </div>
                <div className="showcase__sticker showcase__shape--3">
                    <Flower size={120} color="#FFFFFF" />
                </div>
                <div className="showcase__sticker showcase__shape--4">
                    <Sparkle size={70} color="#E3122C" />
                </div>
            </div>
        </section>
    );
}
