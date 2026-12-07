import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { Arrow } from './Shapes';

/*
  Cartes empilées (effet « 3 piliers » de jsmastery).
  - Chaque carte (sauf la dernière) est épinglée en haut de l'écran avec
    pinSpacing: false : la carte suivante remonte PAR-DESSUS au lieu d'être
    repoussée vers le bas.
  - Pendant que la carte suivante arrive, la carte épinglée rétrécit,
    tourne légèrement et s'efface (scrub = liée au scroll).
*/
const TOP = 90; // espace laissé pour la barre de navigation

export default function StackCards({ items }) {
    const ref = useRef(null);

    useGSAP(
        () => {
            const cards = gsap.utils.toArray('.stack-card', ref.current);
            const last = cards[cards.length - 1];

            cards.forEach((card, i) => {
                const next = cards[i + 1];
                if (!next) return;

                ScrollTrigger.create({
                    trigger: card,
                    start: `top top+=${TOP}`,
                    endTrigger: last,
                    end: `top top+=${TOP}`,
                    pin: true,
                    pinSpacing: false,
                });

                gsap.to(card, {
                    scale: 0.75,
                    rotation: -5,
                    autoAlpha: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: next,
                        start: 'top bottom',
                        end: `top top+=${TOP}`,
                        scrub: true,
                    },
                });
            });
        },
        { scope: ref },
    );

    return (
        <div className="stack" ref={ref}>
            {items.map((p) => (
                <article
                    className={`stack-card${p.dark ? ' is-dark' : ''}`}
                    key={p.id}
                    style={{ background: p.color }}
                >
                    <div className="stack-card__text">
                        <span className="chip">{p.category}</span>
                        <h3 className="stack-card__title">{p.title}</h3>
                        <p className="stack-card__subtitle">{p.subtitle}</p>
                        <p className="stack-card__desc">{p.description}</p>
                        <ul className="stack-card__points">
                            {p.points.map((pt) => (
                                <li key={pt}>
                                    <span aria-hidden="true">→</span> {pt}
                                </li>
                            ))}
                        </ul>
                        <div className="stack-card__footer">
                            <div className="stack-card__stack">
                                {p.stack.map((s) => (
                                    <span className="tag" key={s}>
                                        {s}
                                    </span>
                                ))}
                            </div>
                            <a
                                className="link-arrow"
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Voir le code <Arrow />
                            </a>
                        </div>
                    </div>

                    <div className="stack-card__visual-wrap">
                        <span className="stack-card__number">{p.number}</span>

                        <div
                            className="stack-card__visual"
                            data-cursor="Voir"
                            style={{
                                '--c1': p.visual[0],
                                '--c2': p.visual[1],
                            }}
                        >
                            {p.image ? (
                                <img
                                    className="stack-card__image"
                                    src={p.image}
                                    alt={`Capture d'écran du projet ${p.title}`}
                                    loading="lazy"
                                />
                            ) : (
                                <div className="mock__body">
                                    <div className="mock__title">{p.title}</div>
                                    <div className="mock__lines">
                                        <i />
                                        <i />
                                        <i />
                                    </div>
                                    <span className="mock__sticker">{p.sticker}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}
