import { PROFILE } from "../../data/profile";
import styles from "./Section.module.css";

export default function Contact() {
  return (
    <section>
      <h2 className={styles.title}>Contact</h2>
      <p>{PROFILE.status}.</p>

      <ul className={styles.list}>
        <li>
          Email:{" "}
          <a className={styles.link} href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
        </li>
        {PROFILE.links.map((link) => (
          <li key={link.label}>
            {link.label}:{" "}
            <a
              className={styles.link}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.href.replace("https://", "")}
            </a>
          </li>
        ))}
        <li>Ubicación: {PROFILE.location}</li>
      </ul>
    </section>
  );
}