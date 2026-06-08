export type SkillGroup = {
  title: string;
  items: { name: string; icon: string; tone: string }[];
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  highlights: string[];
};

export const heroHighlights = [
  "Backend orientado a servicios",
  "Microservicios y API Gateway",
  "DevOps con GitHub Actions y Azure DevOps",
  "IA aplicada a casos reales",
];

export const skills: SkillGroup[] = [
  {
    title: "Backend",
    items: [
      { name: "C#", icon: "fa-solid fa-hashtag", tone: "tone-crimson" },
      { name: "ASP.NET Core", icon: "fa-solid fa-layer-group", tone: "tone-azure" },
      { name: "Node.js", icon: "fa-brands fa-node-js", tone: "tone-emerald" },
      { name: "NestJS", icon: "fa-solid fa-shield-halved", tone: "tone-orange" },
      { name: "Java", icon: "fa-solid fa-mug-hot", tone: "tone-amber" },
      { name: "Python", icon: "fa-brands fa-python", tone: "tone-sky" },
      { name: "gRPC", icon: "fa-solid fa-network-wired", tone: "tone-fuchsia" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "fa-brands fa-react", tone: "tone-cyan" },
      { name: "Next.js", icon: "fa-brands fa-react", tone: "tone-ice" },
      { name: "TypeScript", icon: "fa-solid fa-code", tone: "tone-blue" },
      { name: "JavaScript", icon: "fa-brands fa-js", tone: "tone-gold" },
      { name: "HTML", icon: "fa-brands fa-html5", tone: "tone-orange" },
      { name: "CSS", icon: "fa-brands fa-css3-alt", tone: "tone-blue" },
      { name: "Bootstrap", icon: "fa-brands fa-bootstrap", tone: "tone-purple" },
    ],
  },
  {
    title: "Bases de datos",
    items: [
      { name: "SQL Server", icon: "fa-solid fa-database", tone: "tone-silver" },
      { name: "MySQL", icon: "fa-solid fa-database", tone: "tone-cyan" },
      { name: "MariaDB", icon: "fa-solid fa-database", tone: "tone-rose" },
      { name: "PostgreSQL", icon: "fa-solid fa-database", tone: "tone-indigo" },
    ],
  },
  {
    title: "DevOps",
    items: [
      { name: "Docker", icon: "fa-brands fa-docker", tone: "tone-sky" },
      { name: "GitHub Actions", icon: "fa-brands fa-github", tone: "tone-ice" },
      { name: "Azure DevOps", icon: "fa-solid fa-cloud", tone: "tone-azure" },
      { name: "Linux", icon: "fa-brands fa-linux", tone: "tone-amber" },
      { name: "Bash", icon: "fa-solid fa-terminal", tone: "tone-emerald" },
    ],
  },
];

export const projects: PortfolioProject[] = [
  {
    slug: "medicity",
    title: "Medicity",
    category: "Sistema hospitalario",
    description:
      "Monorrepo con microservicios, API Gateway, autenticación y administración para operaciones hospitalarias.",
    longDescription:
      "Medicity centraliza procesos clínicos y administrativos con una arquitectura de microservicios, un gateway unificado y servicios dedicados para autenticación y administración. El enfoque está pensado para escalar módulos sin frenar la experiencia del usuario ni la evolución del negocio.",
    technologies: ["Node.js", "NestJS", "React", "PostgreSQL"],
    githubUrl: "https://github.com/patricio-salazar/medicity",
    demoUrl: "/proyectos/medicity",
    highlights: [
      "Monorrepo con servicios desacoplados",
      "Gateway para enrutar y proteger APIs",
      "Persistencia centralizada en PostgreSQL",
    ],
  },
  {
    slug: "gestion-de-combustibles",
    title: "Gestión de Combustibles",
    category: "Plataforma empresarial",
    description:
      "Solución para administrar combustible y vehículos con servicios distribuidos y contratos eficientes entre módulos.",
    longDescription:
      "La plataforma resuelve el control operativo de combustible y flotas mediante microservicios, despliegue con contenedores y comunicación orientada a servicios con gRPC. La idea es reducir fricción operativa y dejar trazabilidad de cada movimiento.",
    technologies: ["ASP.NET Core", "SQL Server", "Docker", "gRPC"],
    githubUrl: "https://github.com/patricio-salazar/gestion-de-combustibles",
    demoUrl: "/proyectos/gestion-de-combustibles",
    highlights: [
      "Arquitectura pensada para procesos críticos",
      "Contratos gRPC para comunicación interna",
      "Contenedores para despliegue reproducible",
    ],
  },
  {
    slug: "sistema-de-archivos-seguros",
    title: "Sistema de Archivos Seguros",
    category: "Almacenamiento cifrado",
    description:
      "Aplicación para guardar archivos con cifrado, permisos granulares y firmas digitales.",
    longDescription:
      "Este sistema prioriza confidencialidad e integridad. Combina cifrado, control de acceso y firmas digitales para proteger archivos sensibles y garantizar que solo usuarios autorizados puedan operar sobre ellos.",
    technologies: ["Node.js", "React", "MariaDB"],
    githubUrl: "https://github.com/patricio-salazar/sistema-de-archivos-seguros",
    demoUrl: "/proyectos/sistema-de-archivos-seguros",
    highlights: [
      "Cifrado de archivos y control de permisos",
      "Flujos preparados para auditoría",
      "Firmas digitales para validar integridad",
    ],
  },
  {
    slug: "reconocimiento-facial",
    title: "Reconocimiento Facial",
    category: "Biometría",
    description:
      "Herramienta de autenticación biométrica con procesamiento de imágenes y validación de identidades.",
    longDescription:
      "La solución aplica visión por computadora para capturar, comparar y validar rostros como mecanismo de autenticación. Está pensada para escenarios donde la biometría complementa o reemplaza flujos tradicionales de acceso.",
    technologies: ["Python", "OpenCV"],
    githubUrl: "https://github.com/patricio-salazar/reconocimiento-facial",
    demoUrl: "/proyectos/reconocimiento-facial",
    highlights: [
      "Captura y procesamiento de frames",
      "Pipeline biométrico para validación",
      "Base útil para acceso asistido por IA",
    ],
  },
  {
    slug: "data-warehouse-bi",
    title: "Data Warehouse y BI",
    category: "Analítica de datos",
    description:
      "Implementación de ETL, modelado y análisis para convertir datos operativos en indicadores de negocio.",
    longDescription:
      "Este proyecto integra procesos ETL, transformación con PySpark y tableros en Power BI para convertir datos dispersos en información accionable. Sirve como base para decisiones con métricas consistentes y trazables.",
    technologies: ["SQL Server", "PySpark", "Power BI"],
    githubUrl: "https://github.com/patricio-salazar/data-warehouse-bi",
    demoUrl: "/proyectos/data-warehouse-bi",
    highlights: [
      "Procesos ETL reproducibles",
      "Análisis orientado a KPIs",
      "Modelo listo para tableros ejecutivos",
    ],
  },
];

export const contactLinks = {
  github: "https://github.com/patricio-salazar",
  linkedIn: "https://www.linkedin.com/in/patricio-salazar-896291415/",
};
