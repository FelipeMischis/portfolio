import { PROJECTS } from "../../data/projects";
import styles from "./Section.module.css";

export default function Projects() {
  return (
    <section>
      <h2 className={styles.title}>Projects</h2>

      {PROJECTS.map((project) => (
        <article key={project.id} className={styles.card}>
          <h3 className={styles.heading}>
            {project.title} <span className={styles.muted}>({project.year})</span>
          </h3>
          <p className={styles.muted}>{project.role}</p>

          {project.award && <span className={styles.badge}>{project.award}</span>}

          <p>{project.summary}</p>

          <ul className={styles.list}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.tags}>
            {project.stack.map((tech) => (
              <span key={tech} className={styles.tag}>
                {tech}
              </span>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}