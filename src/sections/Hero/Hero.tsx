import { Link } from 'react-router-dom';
import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import CtaButton from '../../components/CtaButton/CtaButton';
import HeroCarousel from './HeroCarousel';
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
              <div id="hero-cta-anchor" className={styles.primaryCtaAnchor}>
                <CtaButton
                  label="Crea la tua avventura"
                  variant="primary"
                  className={styles.primaryCta}
                />
              </div>
              <Link to="/demo" className={`nes-btn ${styles.secondaryCta}`}>
                Prova la demo
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <HeroCarousel />
          </div>
        </div>
      </Container>
    </section>
  );
}
