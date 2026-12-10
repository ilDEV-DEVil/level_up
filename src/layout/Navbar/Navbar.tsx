import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../../content/nav';
import CtaButton from '../../components/CtaButton/CtaButton';
import { useCtaFlip } from '../../hooks/useCtaFlip';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navCtaRef = useCtaFlip();

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          LEVEL UP!
        </Link>

        <button
          className={`${styles.menuToggle} ${isMenuOpen ? styles.open : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`${styles.nav} ${isMenuOpen ? styles.open : ''}`}>
          <ul className={styles.links}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link to={`/${link.href}`} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.cta}>
            <div ref={navCtaRef} className={styles.flipAnchor}>
              <CtaButton
                label="Crea la tua avventura"
                variant="primary"
                className={styles.ctaButton}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
