import { useState } from "react";
import SplitHeading from "../components/SplitHeading";
import Reveal from "../components/Reveal";
import Marquee from "../components/Marquee";
import Magnetic from "../components/Magnetic";
import { Arrow } from "../components/Shapes";
import { profile } from "../data/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Sans serveur : on ouvre la messagerie du visiteur avec le message pré-rempli.
  // Pour un vrai envoi, branchez un service comme Formspree ou EmailJS ici.
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Contact portfolio — ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} — ${data.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <section className="page-hero container">
        <Reveal onLoad>
          <span className="badge">
            <span className="badge__dot" /> {profile.available}
          </span>
        </Reveal>
        <SplitHeading as="h1" scroll={false} className="page-title page-title--xl">
          Parlons de votre <span className="accent">projet</span>.
        </SplitHeading>
      </section>

      <section className="container contact">
        <Reveal onLoad delay={0.4} className="contact__info">
          <div>
            <p className="contact__label">Écrivez-moi directement</p>
            <p className="contact__email">{profile.email}</p>
            <button className="btn btn--light btn--sm" onClick={copyEmail}>
              {copied ? "Adresse copiée ✓" : "Copier l'adresse"}
            </button>
          </div>
          <div>
            <p className="contact__label">Ailleurs sur le web</p>
            <ul className="contact__socials">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="social-link">
                    {s.label} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="contact__label">Où</p>
            <p>{profile.location}</p>
          </div>
        </Reveal>

        <Reveal as="form" onLoad delay={0.55} className="form" selector=".field, .form__footer" onSubmit={onSubmit}>
          <div className="field">
            <input id="name" name="name" required placeholder=" " autoComplete="name" />
            <label htmlFor="name">Votre nom</label>
          </div>
          <div className="field">
            <input id="email" name="email" type="email" required placeholder=" " autoComplete="email" />
            <label htmlFor="email">Votre e-mail</label>
          </div>
          <div className="field">
            <textarea id="message" name="message" rows="5" required placeholder=" " />
            <label htmlFor="message">Votre message</label>
          </div>
          <div className="form__footer">
            <Magnetic>
              <button type="submit" className="btn btn--green btn--lg">
                Envoyer le message <Arrow />
              </button>
            </Magnetic>
            {sent && (
              <p className="form__note" role="status">
                Votre messagerie s'est ouverte avec le message pré-rempli. Sinon, écrivez à {profile.email}.
              </p>
            )}
          </div>
        </Reveal>
      </section>

      <section className="section section--tight">
        <Marquee items={["Travaillons ensemble", "Let's talk", "Discutons", "Say hello"]} speed={22} size="xxl" />
      </section>
    </>
  );
}
