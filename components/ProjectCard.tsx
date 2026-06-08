import Link from "next/link";
import type { PortfolioProject } from "../data/portfolio";

type ProjectCardProps = {
  project: PortfolioProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card reveal">
      <div className="project-card-top">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <ul className="project-tech-list" aria-label={`Tecnologías usadas en ${project.title}`}>
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <ul className="project-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="project-actions">
        <a className="project-btn project-btn-primary" href={project.githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link className="project-btn project-btn-secondary" href={project.demoUrl ?? `/proyectos/${project.slug}`}>
          Ver proyecto
        </Link>
      </div>
    </article>
  );
}
