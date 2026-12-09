import type { FaqItem } from './types';

// SOLO domande con risposta confermata dal documento
// Fonte: LEVEL_UP_SPEC.md sezione 6.4 — "solo risposte confermate"

export const FAQ: FaqItem[] = [
  {
    id: 'cosa-ricevo',
    question: 'Cosa ricevo esattamente?',
    answer:
      'Ricevi via email un link e un QR code (dipende dal pacchetto scelto) per accedere all\'avventura online. L\'avventura è ospitata e accessibile da qualsiasi dispositivo (compatibilità per dispositivo dipende dal pacchetto scelto).',
  },
  {
    id: 'competenze-necessarie',
    question: 'Serve saper scrivere una sceneggiatura? Devo avere competenze tecniche?',
    answer:
      'No, non serve alcuna competenza tecnica o di scrittura. Durante la chiamata conoscitiva, racconti semplicemente la persona e i dettagli che la caratterizzano. Creeremo la storia insieme.',
  },
  {
    id: 'formato',
    question: 'In che formato è l\'avventura?',
    answer:
      'L\'avventura è un\'esperienza grafica interattiva online in stile pixel art 8-bit. Non è un video passivo, ma un vero videogioco dove il giocatore legge dialoghi, scopre la storia e, a seconda del pacchetto, può fare scelte che influenzano il racconto.',
  },
];
