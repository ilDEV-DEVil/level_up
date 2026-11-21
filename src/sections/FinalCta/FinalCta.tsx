import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import styles from './FinalCta.module.scss';

export default function FinalCta() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h2>{COPY.footerCTA}</h2>
          <p>{COPY.promise}</p>
          <WhatsAppButton
            label={COPY.footerCTASecondary}
            variant="primary"
            className={styles.button}
          />
        </div>
      </Container>
    </section>
  );
}
