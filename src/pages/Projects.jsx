import SplitHeading from "../components/SplitHeading";
import Reveal from "../components/Reveal";
import StackCards from "../components/StackCards";
import { Arrow } from "../components/Shapes";
import { otherProjects, projects } from "../data/content";

export default function Projects() {
  return (
    <>
      <section className="page-hero container">
        <Reveal onLoad><span className="eyebrow">Projets · {projects.length} réalisations</span></Reveal>
        <SplitHeading as="h1" scroll={false} className="page-title">
          Des projets construits avec <span className="accent">soin</span> et animés avec intention.
        </SplitHeading>
        <Reveal onLoad delay={0.4}>
          <p className="lead">
            Faites défiler : chaque carte se pose sur la précédente. Un clic sur « Voir le code » ouvre le dépôt.
          </p>
        </Reveal>
      </section>

      {/* Cartes empilées épinglées */}
      <section className="container stack-section">
        <StackCards items={projects} />
      </section>

      {/* Liste des autres projets : effet de survol 100 % CSS */}
      <section className="section container">
        <SplitHeading className="h2">Autres expérimentations</SplitHeading>
        <Reveal as="ul" className="project-list">
          {otherProjects.map((p, i) => (
            <li className="project-row" key={p.title}>
              <span className="project-row__index">0{i + 1}</span>
              <span className="project-row__title">{p.title}</span>
              <span className="project-row__type">{p.type}</span>
              <span className="project-row__year">{p.year}</span>
              <span className="project-row__arrow"><Arrow size={22} /></span>
            </li>
          ))}
        </Reveal>
      </section>
    </>
  );
}
