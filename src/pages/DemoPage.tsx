import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar/Navbar';
import Footer from '../layout/Footer/Footer';
import DemoDisclaimer from '../demo/DemoDisclaimer';
import DemoChapter from '../demo/DemoChapter';
import styles from './DemoPage.module.scss';

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main className={styles.demo}>
        <DemoDisclaimer />
        <DemoChapter />
        <div className={styles.nav}>
          <Link to="/#pacchetti" className={styles.link}>
            ← Torna ai pacchetti
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
