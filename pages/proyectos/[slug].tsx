import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { projects, type PortfolioProject } from "../../data/portfolio";

type ProjectPageProps = {
  project: PortfolioProject;
};

export default function ProjectPage({ project }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{project.title} | Patricio Salazar</title>
        <meta name="description" content={project.description} />
      </Head>

      <section className="section project-detail-section">
        <div className="container project-detail">
          <Link href="/#proyectos" className="back-link">
            ← Volver a proyectos
          </Link>
          <span className="project-category">{project.category}</span>
          <h1>{project.title}</h1>
          <p className="project-detail-summary">{project.longDescription}</p>

          <div className="project-detail-columns">
            <article className="detail-panel">
              <h2>Stack</h2>
              <ul className="project-tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>

            <article className="detail-panel">
              <h2>Qué resuelve</h2>
              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="project-actions">
            <a className="project-btn project-btn-primary" href={project.githubUrl} target="_blank" rel="noreferrer">
              Ver repositorio
            </a>
            <Link className="project-btn project-btn-secondary" href="/#contacto">
              Contactar sobre este proyecto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: projects.map((project) => ({ params: { slug: project.slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<ProjectPageProps> = async (context) => {
  const slug = context.params?.slug;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { notFound: true };
  }

  return {
    props: {
      project,
    },
  };
};
