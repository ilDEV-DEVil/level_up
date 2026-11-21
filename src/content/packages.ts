import type { Package } from './types';

export const PACKAGES: Package[] = [
  {
    id: 'natale',
    workingName: 'Pacchetto Natale (nome di lavoro)',
    tagline: 'Trama natalizia predefinita',
    description:
      'Un\'avventura natalizia standard, con il festeggiato come protagonista. Personalizzazione dell\'avatar pixel art del festeggiato.',
    features: [
      { label: 'Trama natalizia predefinita', status: 'confirmed' },
      { label: 'Avatar pixel art del festeggiato', status: 'confirmed' },
      { label: 'Numero di personaggi', status: 'tbd' },
      { label: 'Numero di capitoli', status: 'tbd' },
      { label: 'Scelte multiple', status: 'tbd' },
      { label: 'Video integrati', status: 'tbd' },
      { label: 'Dispositivi supportati', status: 'tbd' },
      { label: 'Revisioni incluse', status: 'tbd' },
    ],
    price: 'Prezzo su richiesta',
    note: 'Modalità di personalizzazione e consultazione telefonica da precisare',
  },
  {
    id: 'personalizzato',
    workingName: 'Pacchetto Personalizzato (nome di lavoro)',
    tagline: 'Su misura per chi lo conosci bene',
    description:
      'Una storia completamente su misura con i tuoi dettagli. 3 personaggi e 3 capitoli, uno per personaggio, basati su aneddoti e passioni autentiche.',
    features: [
      { label: 'Storia completamente su misura', status: 'confirmed' },
      { label: '3 personaggi', status: 'confirmed' },
      { label: '3 capitoli (uno per personaggio)', status: 'confirmed' },
      { label: 'Scelte multiple', status: 'confirmed' },
      { label: 'No', status: 'confirmed' },
      { label: 'Video integrati', status: 'tbd' },
      { label: 'Desktop/PC', status: 'confirmed' },
      { label: 'Revisioni (numero e termini)', status: 'tbd' },
    ],
    price: 'Prezzo su richiesta',
    note: 'Produzione stimata circa 2 settimane (da confermare)',
  },
  {
    id: 'completo',
    workingName: 'Pacchetto Completo (nome di lavoro)',
    tagline: 'L\'avventura definitiva',
    description:
      'L\'esperienza più ricca e immersiva. Fino a 6 personaggi, scelte multiple che influenzano la trama, video reali integrati in ogni capitolo, fruibile su desktop e mobile.',
    features: [
      { label: 'Storia completamente su misura', status: 'confirmed' },
      { label: 'Fino a 6 personaggi', status: 'confirmed' },
      { label: 'Capitoli (uno per personaggio, fino a 6)', status: 'tbd' },
      { label: 'Scelte multiple', status: 'confirmed' },
      { label: 'Sì', status: 'confirmed' },
      { label: 'Video reali in ogni capitolo', status: 'confirmed' },
      { label: 'Desktop/PC e mobile', status: 'confirmed' },
      { label: 'Revisioni (numero e termini)', status: 'tbd' },
    ],
    price: 'Prezzo su richiesta',
    note: 'Produzione stimata circa 2 settimane (da confermare)',
  },
];
