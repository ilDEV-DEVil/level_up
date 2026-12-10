import { useEffect, useRef, useState } from 'react';
import { DEMO_CONTENT } from '../content/demoContent';
import type { DemoContent, DemoStep } from '../content/types';
import PlaceholderImage from '../components/PlaceholderImage/PlaceholderImage';
import CtaButton from '../components/CtaButton/CtaButton';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { interpolate, NARRATOR_DISPLAY_NAME } from './interpolate';
import speakerOnIcon from '../assets/demo/speaker-on.png';
import speakerMutedIcon from '../assets/demo/speaker-muted.png';
import styles from './DemoPlayer.module.scss';

interface DemoPlayerProps {
  protagonistName: string;
}

interface Position {
  chapterIndex: number;
  steps: DemoStep[];
  stepIndex: number;
}

// Tipizzazione esplicita (invece della literal inferita da `satisfies`) per
// avere un indice su `characters` e array `chapters`/`choices` generici.
const content: DemoContent = DEMO_CONTENT;
const { chapters } = content;

export default function DemoPlayer({ protagonistName }: DemoPlayerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [position, setPosition] = useState<Position>({
    chapterIndex: 0,
    steps: chapters[0].dialogues,
    stepIndex: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!content.backgroundMusic) return;

    const audio = new Audio(content.backgroundMusic);
    audio.loop = true;
    audio.volume = 0.4;
    // Se il browser blocca l'autoplay non blocchiamo la demo per questo.
    audio.play().catch(() => {});
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }

  const tokens = { protagonistName, narratorName: NARRATOR_DISPLAY_NAME };
  const currentChapter = chapters[position.chapterIndex];
  const currentStep: DemoStep | undefined = position.steps[position.stepIndex];
  const hasNextStep = position.stepIndex < position.steps.length - 1;
  const hasNextChapter = position.chapterIndex < chapters.length - 1;

  function goToSteps(steps: DemoStep[], chapterIndex = position.chapterIndex) {
    setPosition({ chapterIndex, steps, stepIndex: 0 });
  }

  function handleNext() {
    if (hasNextStep) {
      setPosition({ ...position, stepIndex: position.stepIndex + 1 });
    } else if (hasNextChapter) {
      const nextChapterIndex = position.chapterIndex + 1;
      goToSteps(chapters[nextChapterIndex].dialogues, nextChapterIndex);
    } else {
      // Nessun altro step né capitolo: segna la fine della demo.
      setPosition({ ...position, stepIndex: position.stepIndex + 1 });
    }
  }

  function handleChoice(next: string) {
    goToSteps(currentChapter.choices?.[next] ?? []);
  }

  if (!currentStep) {
    return (
      <div className={`nes-container is-dark ${styles.ending}`}>
        {content.backgroundMusic && (
          <button
            type="button"
            onClick={toggleMute}
            className={styles.muteButton}
            aria-label={isMuted ? 'Attiva audio' : 'Disattiva audio'}
          >
            <img
              src={isMuted ? speakerMutedIcon : speakerOnIcon}
              alt=""
              className={styles.muteIcon}
            />
          </button>
        )}
        <h2 className={styles.endingHeading}>{content.ending.heading}</h2>
        <p className={styles.endingBody}>{content.ending.body}</p>
        <CtaButton label="Richiedi la tua avventura" variant="primary" />
      </div>
    );
  }

  const speakerCharacter = content.characters[currentStep.character];
  const speakerName = interpolate(speakerCharacter?.name ?? currentStep.character, tokens);
  const speakerText = interpolate(currentStep.text, tokens);

  return (
    <div className={styles.sceneWrapper}>
      <div className={styles.stage}>
        {currentChapter.backgroundImage ? (
          <img
            src={currentChapter.backgroundImage}
            alt={currentChapter.title}
            className={`${styles.ambience} ${styles.ambienceImage}`}
          />
        ) : (
          <PlaceholderImage
            label={currentChapter.background}
            aspectRatio="auto"
            tone="dark"
            className={styles.ambience}
          />
        )}

        <div className={`nes-container is-dark is-rounded ${styles.badge}`}>
          <p className={styles.badgeText}>{currentChapter.title}</p>
        </div>

        <div className={styles.characterSlot}>
          {speakerCharacter?.image ? (
            <img
              src={speakerCharacter.image}
              alt={speakerName}
              className={styles.characterImage}
            />
          ) : (
            <PlaceholderImage
              label={speakerName}
              aspectRatio="square"
              tone="light"
              className={styles.characterImage}
            />
          )}
        </div>

        {content.backgroundMusic && (
          <button
            type="button"
            onClick={toggleMute}
            className={styles.muteButton}
            aria-label={isMuted ? 'Attiva audio' : 'Disattiva audio'}
          >
            <img
              src={isMuted ? speakerMutedIcon : speakerOnIcon}
              alt=""
              className={styles.muteIcon}
            />
          </button>
        )}
      </div>

      <div className={styles.overlayBottom}>
        <div
          key={`${position.chapterIndex}-${position.stepIndex}`}
          className={`nes-container is-dark with-title ${styles.dialogue} ${
            prefersReducedMotion ? '' : styles.animated
          }`}
        >
          <p className="title">{speakerName}</p>
          <p className={styles.text}>{speakerText}</p>

          {currentStep.type === 'question' ? (
            <div className={styles.choices}>
              {currentStep.choices.map((choice) => (
                <button
                  key={choice.next}
                  type="button"
                  className="nes-btn is-primary"
                  onClick={() => handleChoice(choice.next)}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`nes-btn is-primary ${styles.nextButton}`}
            >
              Avanti →
            </button>
          )}
        </div>
      </div>

      <p className={styles.progress}>
        Capitolo {position.chapterIndex + 1} / {chapters.length} — {position.stepIndex + 1} /{' '}
        {position.steps.length}
      </p>
    </div>
  );
}
