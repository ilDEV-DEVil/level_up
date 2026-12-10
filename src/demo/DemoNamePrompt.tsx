import { useState } from 'react';
import styles from './DemoNamePrompt.module.scss';

interface DemoNamePromptProps {
  onSubmit: (name: string) => void;
}

export default function DemoNamePrompt({ onSubmit }: DemoNamePromptProps) {
  const [name, setName] = useState('');
  const trimmedName = name.trim();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!trimmedName) return;
    onSubmit(trimmedName);
  }

  return (
    <div className={`nes-container is-dark ${styles.prompt}`}>
      <h2 className={styles.heading}>Prima di iniziare...</h2>
      <p className={styles.hint}>
        Come si chiama la persona che vuoi festeggiare? Sarà lei la protagonista della storia.
      </p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className="nes-field">
          <input
            type="text"
            className={`nes-input ${styles.input}`}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Il nome del festeggiato"
            aria-label="Il nome del festeggiato"
          />
        </div>

        <button type="submit" className="nes-btn is-primary" disabled={!trimmedName}>
          Inizia l'avventura →
        </button>
      </form>
    </div>
  );
}
