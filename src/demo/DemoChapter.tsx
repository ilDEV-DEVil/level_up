import { useState } from 'react';
import { DEMO_CONTENT } from '../content/demoContent';
import PlaceholderImage from '../components/PlaceholderImage/PlaceholderImage';
import DemoChoice from './DemoChoice';
import DemoVideoPlaceholder from './DemoVideoPlaceholder';
import styles from './DemoChapter.module.scss';

export default function DemoChapter() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showChoice, setShowChoice] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const chapters = DEMO_CONTENT.chapters;
  const currentChapter = chapters[chapterIndex];
  const currentDialogue = currentChapter.dialogueSteps[dialogueIndex];
  const hasNextDialogue =
    dialogueIndex < currentChapter.dialogueSteps.length - 1;
  const hasNextChapter = chapterIndex < chapters.length - 1;

  const handleNext = () => {
    if (hasNextDialogue) {
      setDialogueIndex(dialogueIndex + 1);
    } else if (hasNextChapter) {
      setChapterIndex(chapterIndex + 1);
      setDialogueIndex(0);
    } else {
      setShowChoice(true);
    }
  };

  const nextLabel = hasNextDialogue || hasNextChapter ? 'Avanti →' : 'Vedi le scelte →';

  if (showChoice && !showVideo) {
    return <DemoChoice onChoice={() => setShowVideo(true)} />;
  }

  if (showVideo) {
    return <DemoVideoPlaceholder />;
  }

  return (
    <div className={styles.chapter}>
      <div className={styles.header}>
        <h2>{currentChapter.title}</h2>
      </div>

      <PlaceholderImage
        label={currentChapter.ambientationDescription}
        aspectRatio="wide"
        tone="dark"
        className={styles.ambience}
      />

      <div className={`nes-container is-dark ${styles.dialogue}`}>
        <p className={styles.character}>{currentDialogue?.character}</p>
        <p className={styles.text}>{currentDialogue?.dialogue}</p>
      </div>

      <button
        onClick={handleNext}
        className={`nes-btn is-primary ${styles.nextButton}`}
        type="button"
      >
        {nextLabel}
      </button>

      <p className={styles.progress}>
        Capitolo {chapterIndex + 1} / {chapters.length} — {dialogueIndex + 1} /{' '}
        {currentChapter.dialogueSteps.length}
      </p>
    </div>
  );
}
