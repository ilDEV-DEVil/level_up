import { COPY } from '../../content/copy';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import Container from '../../components/Container/Container';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.content}>
          <div className={styles.cta}>
            <h3>{COPY.footerCTA}</h3>
            <WhatsAppButton
              label={COPY.footerCTASecondary}
              variant="primary"
            />
          </div>

          <div className={styles.links}>
            <a href="#" aria-label="Termini di servizio">
              {COPY.footerTerms} <span>{COPY.footerTermsPlaceholder}</span>
            </a>
            <a href="#" aria-label="Privacy policy">
              {COPY.footerPrivacy} <span>{COPY.footerPrivacyPlaceholder}</span>
            </a>
          </div>

          <p className={styles.copyright}>{COPY.footerCopyright}</p>
        </div>
      </Container>
    </footer>
  );
}
