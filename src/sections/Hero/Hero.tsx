import { Link } from 'react-router-dom';
import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import PlaceholderImage from '../../components/PlaceholderImage/PlaceholderImage';
import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.payoff}>{COPY.payoff}</p>
            <h1>{COPY.headline}</h1>
            <p className={styles.promise}>{COPY.promise}</p>
            <p className={styles.subtitle}>{COPY.heroSubtitle}</p>

            <div className={styles.cta}>
              <WhatsAppButton
                label="Richiedi informazioni"
                variant="primary"
              />
              <Link to="/demo" className={`nes-btn ${styles.secondaryCta}`}>
                Prova la demo
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <PlaceholderImage
              label="Avventura pixel art — Screenshot di esempio"
              aspectRatio="wide"
              tone="dark"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
