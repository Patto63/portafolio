import Image from "next/image";
import { heroHighlights } from "../data/portfolio";

export function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <span className="pill">8.º semestre · Universidad Técnica de Ambato</span>
          <h1>
            Patricio Salazar
            <span>Desarrollador de software enfocado en backend, microservicios y DevOps.</span>
          </h1>
          <p>
            Me interesa construir soluciones robustas con C#, Node.js, React y Python, integrando automatización,
            infraestructura y componentes de inteligencia artificial cuando agregan valor real.
          </p>

          <div className="hero-actions">
            <a className="primary-btn" href="#proyectos">
              Ver proyectos
            </a>
            <a className="secondary-btn" href="#contacto">
              Contactar
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Intereses principales">
            {heroHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual reveal">
          <div className="avatar-frame">
            <Image
              src="/img/patricio-linkedin.jpg"
              alt="Foto de perfil de Patricio Salazar"
              width={480}
              height={480}
              priority
            />
          </div>
          <div className="hero-card">
            <strong>Perfil técnico</strong>
            <p>Backend, microservicios, automatización y analítica aplicada a productos reales.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
