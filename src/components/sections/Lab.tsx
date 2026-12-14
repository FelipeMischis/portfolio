import { LAB } from "../../data/lab";
import styles from "./Section.module.css";

export default function Lab() {
  return (
    <section>
      <h2 className={styles.title}>Lab</h2>
      <p className={styles.muted}>Experimentos y proyectos personales.</p>

      {LAB.map((item) => (
        <article key={item.title} className={styles.card}>
          <h3 className={styles.heading}>{item.title}</h3>
          <p>{item.description}</p>
          <div className={styles.tags}>
            {item.stack.map((tech) => (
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