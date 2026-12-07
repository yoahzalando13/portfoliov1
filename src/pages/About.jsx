import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import SplitHeading from '../components/SplitHeading';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';
import Marquee from '../components/Marquee';
import { getEnterDelay } from '../components/Transition';
import { Diamond, Sparkle } from '../components/Shapes';
import { about, profile } from '../data/content';
import logoRed from '../assets/logo-lr-red.png';
import gremlin from '../assets/gremlin.jpg.jpeg';

export default function About() {
    const page = useRef(null);

    useGSAP(
        () => {
            // Portrait : entrée en rotation + parallaxe au scroll
            gsap.from('.portrait', {
                scale: 0.6,
                rotation: 12,
                autoAlpha: 0,
                duration: 1.2,
                ease: 'back.out(1.4)',
                delay: getEnterDelay() + 0.3,
            });
            gsap.to('.portrait__inner', {
                yPercent: -15,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.about-hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // Frise : la ligne se dessine au fur et à mesure du scroll (scaleY de 0 à 1)
            gsap.from('.timeline__progress', {
                scaleY: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.timeline',
                    start: 'top 70%',
                    end: 'bottom 70%',
                    scrub: true,
                },
            });

            // Chaque étape glisse depuis le côté et le point se remplit
            gsap.utils.toArray('.timeline__item').forEach((item) => {
                gsap.from(item, {
                    x: 80,
                    autoAlpha: 0,
                    duration: 0.9,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                });
                ScrollTrigger.create({
                    trigger: item,
                    start: 'top 70%',
                    toggleClass: {
                        targets: item.querySelector('.timeline__dot'),
                        className: 'is-active',
                    },
                });
            });

            // Les cartes de valeurs partent à plat puis se penchent
            gsap.from('.value-card', {
                y: 120,
                rotation: 0,
                autoAlpha: 0,
                stagger: 0.15,
                duration: 1.1,
                ease: 'back.out(1.3)',
                scrollTrigger: { trigger: '.values', start: 'top 80%', once: true },
            });
        },
        { scope: page },
    );

    return (
        <div ref={page}>
            {/* ---------- HERO ---------- */}
            <section className="about-hero container">
                <div className="about-hero__text">
                    <Reveal onLoad>
                        <span className="eyebrow">À propos</span>
                    </Reveal>
                    <SplitHeading as="h1" scroll={false} className="page-title">
                        Développeur le jour, <span className="accent">animateur</span> la nuit.
                    </SplitHeading>
                    <Reveal onLoad delay={0.4}>
                        <p className="lead">{about.intro}</p>
                        <p className="lead lead--muted">{about.second}</p>
                    </Reveal>
                </div>

                <div className="portrait">
                    <div className="portrait__inner">
                        {/* Remplacez ce bloc par <img src="/photo.jpg" alt="..." /> pour mettre votre photo */}
                        <img src={gremlin} alt="..." />

                        <span className="portrait__tag">Hello </span>
                    </div>
                    <div className="portrait__shape portrait__shape--1">
                        <Sparkle size={60} />
                    </div>
                    <div className="portrait__shape portrait__shape--2">
                        <Diamond size={70} from="currentColor" to="#8A8A8A" />
                    </div>
                </div>
            </section>

            {/* ---------- CHIFFRES ---------- */}
            <section className="section container">
                <Reveal className="stats">
                    {about.stats.map((s) => (
                        <div className="stat" key={s.label}>
                            <span className="stat__value">
                                <Counter value={s.value} suffix={s.suffix} />
                            </span>
                            <span className="stat__label">{s.label}</span>
                        </div>
                    ))}
                </Reveal>
            </section>

            {/* ---------- PARCOURS ---------- */}
            <section className="section container">
                <SplitHeading className="h2">Mon parcours</SplitHeading>
                <div className="timeline">
                    <div className="timeline__line">
                        <div className="timeline__progress" />
                    </div>
                    {about.timeline.map((t) => (
                        <div className="timeline__item" key={t.year}>
                            <span className="timeline__dot" />
                            <span className="timeline__year">{t.year}</span>
                            <h3>{t.title}</h3>
                            <p>{t.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ---------- VALEURS ---------- */}
            <section className="section container">
                <SplitHeading className="h2 center">Ce qui compte pour moi</SplitHeading>
                <div className="values">
                    {about.values.map((v) => (
                        <article
                            className={`value-card${v.dark ? ' is-dark' : ''}`}
                            key={v.title}
                            style={{ background: v.color, transform: `rotate(${v.rotate}deg)` }}
                        >
                            <h3>{v.title}</h3>
                            <p>{v.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section section--tight">
                <Marquee
                    items={[
                        'Curieux',
                        'Rigoureux',
                        'Créatif',
                        'Autonome',
                        "À l'écoute",
                        'Passionné',
                    ]}
                    speed={24}
                    size="xl"
                    reverse
                />
            </section>
        </div>
    );
}
