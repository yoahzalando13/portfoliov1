/*
  Bande qui défile à l'infini — 100 % CSS (aucun JavaScript).
  Astuce : la liste est rendue DEUX fois. L'animation déplace la piste de 0 à -50 % :
  quand la première copie est sortie, la seconde est exactement à sa place
  et la boucle recommence sans saut visible.
*/
export default function Marquee({ items, speed = 30, reverse = false, size = "md", className = "" }) {
  const list = (hidden) => (
    <ul className="marquee__list" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li className="marquee__item" key={i}>
          {item}
          <span className="marquee__star" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee marquee--${size} ${reverse ? "marquee--reverse" : ""} ${className}`}
      style={{ "--speed": `${speed}s` }}
    >
      <div className="marquee__track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
