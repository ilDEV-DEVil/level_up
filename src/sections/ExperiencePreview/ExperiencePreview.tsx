import { Link } from 'react-router-dom';
import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import PlaceholderImage from '../../components/PlaceholderImage/PlaceholderImage';
import styles from './ExperiencePreview.module.scss';

export default function ExperiencePreview() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.previewTitle}
          subtitle={COPY.previewDescription}
        />

        <div className={styles.preview}>
          <PlaceholderImage
            label="Ambientazione pixel art, personaggio in primo piano, box dialogo in basso (stile caso Nizar)"
            aspectRatio="wide"
            tone="dark"
          />
        </div>

        <div className={styles.cta}>
          <Link to="/demo" className={`nes-btn is-primary ${styles.ctaLink}`}>
            Prova la demo completa →
          </Link>
        </div>
      </Container>
    </section>
  );
}
