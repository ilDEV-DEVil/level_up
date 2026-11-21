import { useState } from 'react';
import { DEMO_CONTENT } from '../content/demoContent';
import PlaceholderImage from '../components/PlaceholderImage/PlaceholderImage';
import DemoChoice from './DemoChoice';
import DemoVideoPlaceholder from './DemoVideoPlaceholder';
import styles from './DemoChapter.module.scss';

export default function DemoChapter() {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showChoice, setShowChoice] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const currentDialogue = DEMO_CONTENT.chapter.dialogueSteps[dialogueIndex];
  const hasNextDialogue = dialogueIndex < DEMO_CONTENT.chapter.dialogueSteps.length - 1;

  const handleNextDialogue = () => {
    if (hasNextDialogue) {
      setDialogueIndex(dialogueIndex + 1);
    } else {
      setShowChoice(true);
    }
  };

  if (showChoice && !showVideo) {
    return <DemoChoice onChoice={() => setShowVideo(true)} />;
  }

  if (showVideo) {
    return <DemoVideoPlaceholder />;
  }

  return (
    <div className={styles.chapter}>
      <div className={styles.header}>
        <h2>{DEMO_CONTENT.chapter.title}</h2>
      </div>

      <PlaceholderImage
        label={DEMO_CONTENT.chapter.ambientationDescription}
        aspectRatio="wide"
        tone="dark"
        className={styles.ambience}
      />

      <div className={`nes-container is-dark ${styles.dialogue}`}>
        <p className={styles.character}>{currentDialogue?.character}</p>
        <p className={styles.text}>{currentDialogue?.dialogue}</p>
      </div>

      <button
        onClick={handleNextDialogue}
        className={`nes-btn is-primary ${styles.nextButton}`}
        type="button"
      >
        {hasNextDialogue ? 'Avanti →' : 'Vedi le scelte →'}
      </button>

      <p className={styles.progress}>
        {dialogueIndex + 1} / {DEMO_CONTENT.chapter.dialogueSteps.length}
      </p>
    </div>
  );
}
