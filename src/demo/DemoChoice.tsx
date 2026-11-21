import { useState } from 'react';
import { DEMO_CONTENT } from '../content/demoContent';
import styles from './DemoChoice.module.scss';

interface DemoChoiceProps {
  onChoice: () => void;
}

export default function DemoChoice({ onChoice }: DemoChoiceProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleChoice = (id: string) => {
    setSelectedId(id);
    setTimeout(() => {
      onChoice();
    }, 800);
  };

  return (
    <div className={styles.choice}>
      <div className={styles.header}>
        <h2>{DEMO_CONTENT.choice.question}</h2>
      </div>

      <div className={styles.options}>
        {DEMO_CONTENT.choice.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleChoice(option.id)}
            className={`nes-btn ${
              selectedId === option.id ? 'is-primary' : ''
            } ${styles.option}`}
            type="button"
          >
            <span>{option.label}</span>
            {selectedId === option.id && (
              <div className={styles.consequence}>{option.consequence}</div>
            )}
          </button>
        ))}
      </div>

      {selectedId && (
        <p className={styles.hint}>Preparati al prossimo capitolo...</p>
      )}
    </div>
  );
}
