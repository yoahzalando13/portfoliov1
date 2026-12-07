import { Icon } from "./Shapes";

/*
  Carrousel 3D qui tourne en continu (100 % CSS).
  - .ring__inner est un « plateau » en 3D (transform-style: preserve-3d)
    animé par @keyframes ring-rotate : il tourne sur l'axe Y.
  - Chaque carte est tournée de (360° / nombre de cartes) × son index,
    puis repoussée vers l'extérieur avec translateZ : elles forment un cercle.
  - On ne touche JAMAIS au transform de .ring__inner en JavaScript (il est
    déjà animé par le CSS) : GSAP anime seulement le conteneur .ring.
*/
export default function ServiceRing({ items }) {
  return (
    <div className="ring">
      <div className="ring__inner" style={{ "--quantity": items.length }}>
        {items.map((s, i) => (
          <article
            key={s.title}
            className="ring__card"
            style={{ "--index": i, ...(s.rgb ? { "--color-card": s.rgb } : {}) }}
          >
            <div className="ring__img" />
            <div className="ring__content">
              <span className="ring__tag">{s.tag}</span>
              <span className="ring__icon"><Icon name={s.icon} size={26} /></span>
              <h3 className="ring__title">{s.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
