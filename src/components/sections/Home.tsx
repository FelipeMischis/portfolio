import { PROFILE } from "../../data/profile";
import { useClock } from "../../hooks/useClock";
import type { SectionId } from "../../types";
import styles from "./Home.module.css";

interface HomeProps {
  onNavigate: (section: SectionId) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const now = useClock();
  const base = import.meta.env.BASE_URL;
  const time = now.toLocaleTimeString("es-AR", { hour12: false });
  const date = now.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section>
      <p className={styles.prompt}>A:\&gt; portfolio.exe</p>
      <h1 className={styles.title}>
        {PROFILE.name}
        <span className={styles.cursor} />
      </h1>
      <p className={styles.role}>{PROFILE.role}</p>

      <div className={styles.cards}>
        <div className={styles.card}>
          <span className={styles.label}>local time</span>
          <strong className={styles.value}>{time}</strong>
          <span className={styles.small}>{date}</span>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>status</span>
          <strong className={styles.value}>
            <span className={styles.dot} /> online
          </strong>
          <span className={styles.small}>
            {PROFILE.status} · {PROFILE.location}
          </span>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>education</span>
          <strong className={styles.value}>{PROFILE.education}</strong>
          <span className={styles.small}>{PROFILE.school}</span>
        </div>
      </div>

      <div className={styles.links}>
        <button
          type="button"
          className={styles.link}
          onClick={() => onNavigate("projects")}
        >
          Projects
        </button>

        <a
          className={styles.link}
          href={`${base}${PROFILE.cv.en}`}
          download
        >
          CV (EN)
        </a>

        <a
          className={styles.link}
          href={`${base}${PROFILE.cv.es}`}
          download
        >
          CV (ES)
        </a>

        {PROFILE.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}