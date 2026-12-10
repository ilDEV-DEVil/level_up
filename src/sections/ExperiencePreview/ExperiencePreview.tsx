import { Link } from 'react-router-dom';
import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './ExperiencePreview.module.scss';

export default function ExperiencePreview() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.previewTitle}
          subtitle={COPY.previewDescription}
        />

        <div className={styles.cta}>
          <Link to="/demo" className={`nes-btn ${styles.ctaLink}`}>
            Prova la demo
          </Link>
        </div>
      </Container>
    </section>
  );
}
