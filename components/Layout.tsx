import Link from "next/link";
import type { ReactNode } from "react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/#inicio" className="brand" aria-label="Ir al inicio">
            <span className="brand-mark">PS</span>
            <span className="brand-copy">
              <strong>Patricio Salazar</strong>
              <small>Software Developer Portfolio</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#inicio" className="back-to-top">
            Volver arriba
          </a>
        </div>
      </footer>
    </div>
  );
}
