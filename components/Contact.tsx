import { useState } from "react";
import { contactLinks } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="section" id="contacto">
      <div className="container contact-grid">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos sobre backend, automatización o una oportunidad de trabajo"
            description="El formulario es simple, pensado para capturar el mensaje sin distraer al visitante."
          />

          <div className="social-links reveal">
            <a href={contactLinks.github} target="_blank" rel="noreferrer">
              <i className="fa-brands fa-github" aria-hidden="true" />
              GitHub
            </a>
            <a href={contactLinks.linkedIn} target="_blank" rel="noreferrer">
              <i className="fa-brands fa-linkedin" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input type="text" name="name" placeholder="Tu nombre" required />
          </label>
          <label>
            Correo
            <input type="email" name="email" placeholder="tu@email.com" required />
          </label>
          <label>
            Mensaje
            <textarea name="message" rows={5} placeholder="Cuéntame sobre tu proyecto o vacante" required />
          </label>

          <button type="submit" className="primary-btn">
            Enviar mensaje
          </button>

          {sent && <p className="form-feedback">Gracias. El mensaje quedó listo para ser enviado.</p>}
        </form>
      </div>
    </section>
  );
}
