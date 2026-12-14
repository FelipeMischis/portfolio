import type { ReactNode } from "react";
import styles from "./Monitor.module.css";

interface MonitorProps {
  children: ReactNode;
}

export default function Monitor({ children }: MonitorProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.screen}>
        <div className={styles.content}>{children}</div>
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.power}>
          <span className={styles.led} /> POWER
        </span>
        <div className={styles.buttons}>
          <button type="button" className={styles.pill}>CRT</button>
          <button type="button" className={styles.pill}>THEME</button>
        </div>
      </div>
    </div>
  );
}