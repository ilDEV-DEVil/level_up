export const DEMO_CONTENT = {
  title: 'Prova la demo',
  disclaimer:
    'Questa è una demo di un capitolo singolo. Scelte multiple e video integrati non sono necessariamente inclusi in tutti i pacchetti.',

  chapter: {
    title: 'La Routine Infranta',
    ambientationDescription:
      'Interno pixel art dettagliato: una stanza accogliente con toni caldi e scuri, scrivania disordinata, poster gaming alle pareti.',
    dialogueSteps: [
      {
        id: 'step-1',
        character: 'Protagonista',
        dialogue:
          'Era una mattina come tante altre. Mi sveglio, controllo il telefono... e noto subito che qualcosa non va.',
      },
      {
        id: 'step-2',
        character: 'Protagonista',
        dialogue:
          'Le mie scarpe da corsa preferite sono sparite! Quelle con la suola in carbonio che costano una fortuna. Che caos!',
      },
      {
        id: 'step-3',
        character: 'Protagonista',
        dialogue:
          'Non posso fare la gara di 10km di questo weekend senza le mie scarpe. Devo scoprire cosa è successo...',
      },
    ],
  },

  choice: {
    question: 'Cosa fai per primo?',
    options: [
      {
        id: 'choice-1',
        label: 'Chiami subito Francesca, il tuo amico più fidato',
        consequence:
          'Francesca risponde subito. "Ho una pista per te..." dice misteriosamente.',
      },
      {
        id: 'choice-2',
        label: 'Scruti la stanza cercando indizi',
        consequence:
          'Trovi una nota nascosta sotto il letto: "Vai da Ludovica, lei sa tutto".',
      },
    ],
  },

  video: {
    placeholder:
      'Video placeholder — asset reale da definire. Qui andrà un video di qualche secondo che continua la narrazione.',
  },
};
