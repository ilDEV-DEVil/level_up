import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar/Navbar';
import Footer from '../layout/Footer/Footer';
import DemoDisclaimer from '../demo/DemoDisclaimer';
import DemoNamePrompt from '../demo/DemoNamePrompt';
import DemoPlayer from '../demo/DemoPlayer';
import { useScrollOnNavigate } from '../hooks/useScrollOnNavigate';
import styles from './DemoPage.module.scss';

export default function DemoPage() {
  const [protagonistName, setProtagonistName] = useState<string | null>(null);
  useScrollOnNavigate();

  return (
    <>
      <Navbar />
      <main className={styles.demo}>
        <DemoDisclaimer />
        {protagonistName === null ? (
          <DemoNamePrompt onSubmit={setProtagonistName} />
        ) : (
          <DemoPlayer protagonistName={protagonistName} />
        )}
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
