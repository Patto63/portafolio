import { SectionHeading } from "./SectionHeading";
import { skills } from "../data/portfolio";

export function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <SectionHeading
          eyebrow="Habilidades"
          title="Tecnologías que uso para construir desde la interfaz hasta la infraestructura"
          description="Las tarjetas agrupan el stack principal por área para que la lectura sea rápida y clara."
        />

        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-group reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <div key={item.name} className={`skill-chip ${item.tone}`}>
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
