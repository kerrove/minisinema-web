import Image from "next/image";

import { projects, type Project } from "@/entities/project";
import { FilmStrip } from "@/shared/ui";

function ProjectPoster({ project, index }: { project: Project; index: number }) {
  const shortTitle = project.title.split(" ");

  return (
    <div className="project-poster" data-tone={project.tone} aria-hidden="true">
      {project.imagePath && (
        <Image
          className="project-poster__image"
          src={project.imagePath}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 45vw"
          unoptimized
        />
      )}
      <span className="project-poster__index">{String(index + 1).padStart(2, "0")}</span>
      <span className="project-poster__title">
        {shortTitle.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </span>
    </div>
  );
}

function ProjectScene({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="project-scene"
      id={project.id}
      data-project-kind={project.kind}
      data-reverse={index % 2 === 1 ? "true" : "false"}
    >
      <div className="project-scene__copy">
        <p className="section-kicker">{project.status}</p>
        <h3>{project.title}</h3>
        <p className="project-scene__format">{project.format}</p>
        <p className="project-scene__logline">{project.logline}</p>
        {project.note && <p className="project-scene__note">{project.note}</p>}
        <ul className="credit-list" aria-label={`Участники проекта «${project.title}»`}>
          {project.credits.map((credit) => (
            <li key={credit}>{credit}</li>
          ))}
        </ul>
      </div>
      <ProjectPoster project={project} index={index} />
    </article>
  );
}

export function ProjectsSection() {
  const films = projects.filter((project) => project.kind === "film");

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading section-heading--light">
        <p className="section-kicker">Проекты в разработке</p>
        <h2 id="projects-title">Истории, которым нужен большой экран</h2>
        <p>
          Пять проектов соединяют историческую память, семейное кино и честный разговор с
          подростковой аудиторией.
        </p>
      </div>
      <FilmStrip className="projects-section__strip" />
      <div className="projects-section__list">
        {films.map((project, index) => (
          <ProjectScene key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
