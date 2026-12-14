import { ABOUT } from "../../data/about";
import styles from "./Section.module.css";

export default function About() {
  return (
    <section>
      <h2 className={styles.title}>About</h2>
      <p>{ABOUT.summary}</p>

      <div className={styles.block}>
        <h3 className={styles.heading}>Educación</h3>
        {ABOUT.education.map((item) => (
          <p key={item.title}>
            {item.title}
            <br />
            <span className={styles.muted}>
              {item.place} · {item.period}
            </span>
          </p>
        ))}
      </div>

      <div className={styles.block}>
        <h3 className={styles.heading}>Experiencia</h3>
        {ABOUT.experience.map((item) => (
          <div key={item.role}>
            {item.role}
            <br />
            <span className={styles.muted}>
              {item.place} · {item.period}
            </span>
            <ul className={styles.list}>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className={styles.muted}>Idiomas: {ABOUT.languages.join(" · ")}</p>
    </section>
  );
}