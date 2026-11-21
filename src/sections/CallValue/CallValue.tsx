import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './CallValue.module.scss';

export default function CallValue() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.callValueTitle}
          subtitle={COPY.callValueDescription}
        />

        <div className={styles.content}>
          <ul className={styles.points}>
            {COPY.callValuePoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <p className={styles.closing}>{COPY.callValueClosing}</p>
        </div>
      </Container>
    </section>
  );
}
