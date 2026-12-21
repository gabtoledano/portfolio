import { lazy, Suspense } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { IconGithub } from "@/components/Icons/Icons";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

/**
 * L'étude de cas embarque le JSON des design tokens (~25 ko) : elle est chargée
 * à la demande pour ne pas alourdir le premier chargement de la page.
 */
const CaseStudy = lazy(() => import("@/components/CaseStudy/CaseStudy"));

export default function Projects() {
  return (
    <Section id="projects">
      {/* Le projet qui porte le positionnement passe en premier, en étude de
          cas complète ; les autres projets suivent sous forme de cartes. */}
      <Suspense fallback={null}>
        <Reveal>
          <CaseStudy />
        </Reveal>
      </Suspense>

      <h3 className={styles.subtitle}>Autres projets</h3>

      <Reveal>
        <ul className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </ul>
      </Reveal>

      <div className={styles.more}>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className={styles.moreLink}
        >
          <IconGithub size={16} />
          Voir tous mes projets sur GitHub
        </a>
      </div>
    </Section>
  );
}
