import { SectionHeading } from "./SectionHeading";
import { projects } from "../data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section className="section" id="proyectos">
      <div className="container">
        <SectionHeading
          eyebrow="Proyectos destacados"
          title="Casos reales y académicos donde arquitectura y ejecución importan"
          description="Cada proyecto resume qué resuelve, qué tecnologías usa y hacia dónde puede escalar."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
