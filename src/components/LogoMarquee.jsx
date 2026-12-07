/*
  Bande de logos qui défile à l'infini (100 % CSS, même principe que Marquee) :
  la liste est rendue deux fois et la piste glisse de 0 à -50 %.
  Chaque logo est posé sur une carte blanche : lisible en mode jour comme en mode nuit.
*/
export default function LogoMarquee({ logos, speed = 40, reverse = false }) {
  const list = (hidden) => (
    <ul className="logo-marquee__list" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li className="logo-card" key={l.name} title={l.name}>
          <img src={l.src} alt={hidden ? "" : l.name} draggable="false" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee logo-marquee ${reverse ? "marquee--reverse" : ""}`} style={{ "--speed": `${speed}s` }}>
      <div className="marquee__track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
