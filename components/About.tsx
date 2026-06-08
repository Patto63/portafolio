import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section className="section" id="sobre-mi">
      <div className="container">
        <SectionHeading
          eyebrow="Sobre mí"
          title="Formación técnica con foco en soluciones que escalan"
          description="Trabajo desde la base: arquitectura, calidad, automatización y diseño de sistemas con sentido práctico."
        />

        <div className="about-card reveal">
          <p>
            Soy estudiante de 8.º semestre de Ingeniería de Software en la Universidad Técnica de Ambato, con interés en
            construir software mantenible y orientado a negocio. He participado en proyectos empresariales y académicos que
            involucran microservicios, cifrado, procesamiento de datos y aprendizaje automático.
          </p>
          <p>
            Mi objetivo profesional es crecer como desarrollador backend y full stack con una base sólida en DevOps,
            observabilidad y despliegues confiables. Me motiva trabajar en productos donde la arquitectura soporte el
            crecimiento del equipo y no lo frene.
          </p>
          <p>
            Cuando un proyecto lo exige, también integro IA, automatización y análisis de datos para convertir problemas
            complejos en soluciones más simples de operar y más fáciles de medir.
          </p>
        </div>
      </div>
    </section>
  );
}
