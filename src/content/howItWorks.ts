import type { HowItWorksStep } from './types';

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    id: 'contatto',
    order: 1,
    title: 'Contatto',
    description:
      'Scrivi a noi via WhatsApp. Raccontaci brevemente per chi è l\'avventura e cosa la renderebbe speciale.',
  },
  {
    id: 'chiamata',
    order: 2,
    title: 'Chiamata conoscitiva',
    description:
      'Ci incontriamo al telefono per approfondire. Parliamo di passioni, inside jokes, ricordi e il tono desiderato per la storia.',
  },
  {
    id: 'consegna',
    order: 3,
    title: 'Consegna',
    description:
      'L\'avventura è pronta! Ti inviamo via email un link e un QR code da condividere con il festeggiato.',
  },
];
