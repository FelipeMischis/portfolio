import { STACK } from "../../data/stack";
import styles from "./Section.module.css";

export default function Stack() {
  return (
    <section>
      <h2 className={styles.title}>Stack</h2>

      {STACK.map((group) => (
        <div key={group.title} className={styles.block}>
          <h3 className={styles.heading}>{group.title}</h3>
          <div className={styles.tags}>
            {group.items.map((item) => (
              <span key={item} className={styles.tag}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}