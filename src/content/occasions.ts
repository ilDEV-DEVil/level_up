import type { Occasion } from './types';
import compleannoImage from '../assets/card-occasioni/torta-di-compleanno-pixel-art-luminosa.png';
import nataleImage from '../assets/card-occasioni/albero-di-natale-innevato-in-pixel-art.png';
import sanValentinoImage from '../assets/card-occasioni/cuore-rosso-trafitto-da-una-freccia.png';
import laureaImage from '../assets/card-occasioni/cappello-di-laurea-pixel-art-festivo.png';
import matrimonioImage from '../assets/card-occasioni/sposi-pixel-art-su-torta-nuziale-luminosa.png';
import addioImage from '../assets/card-occasioni/scatola-da-trasloco-con-tesori-da-ufficio.png';
import anniversarioImage from '../assets/card-occasioni/calendario-pixel-con-cuore-red-velvet.png';
import festaImage from '../assets/card-occasioni/regalo-dorato-con-fiocco-rosso.png';

export const OCCASIONS: Occasion[] = [
  {
    id: 'compleanno',
    label: 'Compleanno',
    image: compleannoImage,
  },
  {
    id: 'natale',
    label: 'Natale',
    image: nataleImage,
  },
  {
    id: 'sanvalentino',
    label: 'San Valentino',
    image: sanValentinoImage,
  },
  {
    id: 'laurea',
    label: 'Laurea',
    image: laureaImage,
  },
  {
    id: 'matrimonio',
    label: 'Matrimonio',
    image: matrimonioImage,
  },
  {
    id: 'addio',
    label: 'Cambio lavoro',
    image: addioImage,
  },
  {
    id: 'anniversario',
    label: 'Anniversario',
    image: anniversarioImage,
  },
  {
    id: 'festa',
    label: 'Festa (battesimo, cresima, comunione)',
    image: festaImage,
  },
];
