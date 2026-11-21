import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../../content/nav';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.cta}>
            <WhatsAppButton
              label="WhatsApp"
              variant="primary"
              className={styles.ctaButton}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
