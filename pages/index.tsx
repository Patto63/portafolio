import Head from "next/head";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Patricio Salazar | Portafolio de software</title>
        <meta
          name="description"
          content="Portafolio personal de Patricio Salazar, desarrollador de software enfocado en backend, microservicios, DevOps e inteligencia artificial."
        />
      </Head>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
