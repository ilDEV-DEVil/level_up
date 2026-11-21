import { DEMO_CONTENT } from '../content/demoContent';
import styles from './DemoVideoPlaceholder.module.scss';

export default function DemoVideoPlaceholder() {
  return (
    <div className={styles.container}>
      <div className={`nes-container is-dark ${styles.video}`}>
        <div className={styles.icon}>▶</div>
        <p className={styles.label}>Video</p>
        <p className={styles.description}>{DEMO_CONTENT.video.placeholder}</p>
      </div>

      <p className={styles.closing}>
        Questo è solo un assaggio! Per scoprire la storia completa, crea la tua avventura personalizzata.
      </p>
    </div>
  );
}
