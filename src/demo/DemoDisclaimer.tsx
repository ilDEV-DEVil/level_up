import { DEMO_CONTENT } from '../content/demoContent';
import styles from './DemoDisclaimer.module.scss';

export default function DemoDisclaimer() {
  return (
    <div className={styles.disclaimer}>
      <h1 className={styles.title}>{DEMO_CONTENT.title}</h1>
      <p className={styles.message}>{DEMO_CONTENT.disclaimer}</p>
    </div>
  );
}
