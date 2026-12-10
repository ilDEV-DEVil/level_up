import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import CtaButton from '../../components/CtaButton/CtaButton';
import styles from './FinalCta.module.scss';

export default function FinalCta() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h2>{COPY.footerCTA}</h2>
          <p>{COPY.promise}</p>
          <div id="final-cta-anchor">
            <CtaButton
              label={COPY.footerCTASecondary}
              variant="primary"
              className={styles.button}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
