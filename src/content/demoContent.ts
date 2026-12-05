import type { DemoChapterContent } from './types';

// Anteprima basata su un paio di capitoli della trama natalizia predefinita
// (Pacchetto 1 — Natale). La storia definitiva è ancora da scrivere: qui restano
// solo placeholder espliciti, da sostituire quando il testo sarà pronto.
export const DEMO_CONTENT = {
  title: 'Prova la demo',
  disclaimer:
    'Questa anteprima mostra un paio di capitoli della trama natalizia predefinita (Pacchetto 1). Scelte multiple e video integrati non sono necessariamente inclusi in tutti i pacchetti.',

  chapters: [
    {
      id: 'capitolo-1',
      title: 'Capitolo 1 — [Titolo da definire]',
      ambientationDescription:
        'Ambientazione natalizia pixel art — asset da definire',
      dialogueSteps: [
        {
          id: 'c1-step-1',
          character: 'Narratore',
          dialogue: '[Testo del Capitolo 1 da definire — trama natalizia predefinita]',
        },
      ],
    },
    {
      id: 'capitolo-2',
      title: 'Capitolo 2 — [Titolo da definire]',
      ambientationDescription:
        'Ambientazione natalizia pixel art — asset da definire',
      dialogueSteps: [
        {
          id: 'c2-step-1',
          character: 'Narratore',
          dialogue: '[Testo del Capitolo 2 da definire — trama natalizia predefinita]',
        },
      ],
    },
  ] satisfies DemoChapterContent[],

  choice: {
    question: '[Testo della scelta da definire]',
    options: [
      {
        id: 'choice-1',
        label: '[Opzione 1 — da definire]',
        consequence: '[Conseguenza da definire]',
      },
      {
        id: 'choice-2',
        label: '[Opzione 2 — da definire]',
        consequence: '[Conseguenza da definire]',
      },
    ],
  },

  video: {
    placeholder:
      'Video placeholder — asset reale da definire. Qui andrà un video di qualche secondo che continua la narrazione.',
  },
};
