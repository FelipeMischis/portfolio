
import type { SectionId } from "../../types";
import styles from "./Keyboard.module.css";
import { SECTIONS } from "../../data/section";


const ROWS: string[] = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

interface KeyboardProps {
  active: SectionId;
  onNavigate: (section: SectionId) => void;
}

export default function Keyboard({ active, onNavigate }: KeyboardProps) {
  return (
    <div className={styles.keyboard}>
      <div className={styles.sections}>
        {SECTIONS.map((section) => (
          <button
            key={section}
            type="button"
            className={`${styles.section} ${
              section === active ? styles.active : ""
            }`}
            onClick={() => onNavigate(section)}
          >
            {section.toUpperCase()}
          </button>
        ))}
      </div>

      {ROWS.map((row, i) => (
        <div key={row} className={styles.row}>
          {row.split("").map((letter) => (
            <button key={letter} type="button" className={styles.key}>
              {letter}
            </button>
          ))}
          {i === 2 && (
            <button type="button" className={`${styles.key} ${styles.wide}`}>
              DEL
            </button>
          )}
        </div>
      ))}

      <div className={styles.row}>
        <button type="button" className={`${styles.key} ${styles.space}`}>
          SPACE
        </button>
        <button type="button" className={`${styles.key} ${styles.enter}`}>
          ENTER
        </button>
      </div>
    </div>
  );
}