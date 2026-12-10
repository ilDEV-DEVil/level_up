import type { DemoContent } from './types';
import grumpoImage from '../assets/demo/grumpo.png';
import narratoreImage from '../assets/demo/michela2.png';
import protagonistaImage from '../assets/demo/nimesh-2.png';
import babboNataleImage from '../assets/demo/babbo-natale.png';
import soggiornoImage from '../assets/demo/soggiorno.png';
import backgroundMusic from '../assets/demo/jingle-bit-adventure.mp3';

// Prologo + Capitolo 1 della trama natalizia predefinita (Pacchetto 1 — Natale).
// Prologo e Capitolo 1 condividono lo stesso sfondo (soggiorno con camino e
// albero di Natale); solo i ritratti di Bussola/Fiocco non hanno ancora un
// asset e restano su PlaceholderImage finché la pixel art non è pronta.
export const DEMO_CONTENT = {
  title: 'Missione Salva Natale',
  subtitle: 'Una straordinaria disavventura di {{protagonistName}}',
  disclaimer:
    'Questa anteprima mostra il Prologo e il primo capitolo della trama natalizia predefinita (Pacchetto 1). Scelte multiple incluse. La resa grafica qui mostrata è puramente di esempio, non quella definitiva: serve solo a dare un\'idea del concept e delle vibes dell\'avventura.',
  backgroundMusic,

  characters: {
    Protagonista: { name: '{{protagonistName}}', image: protagonistaImage },
    Narratore: { name: '{{narratorName}}', image: narratoreImage },
    Grumpo: { name: 'Grumpo', image: grumpoImage },
    Bussola: { name: 'Bussola' },
    Fiocco: { name: 'Fiocco' },
    BabboNatale: { name: 'Babbo Natale', image: babboNataleImage },
  },

  chapters: [
    {
      id: 1,
      title: 'Prologo — Una storia di Natale',
      background: 'Soggiorno con camino e albero di Natale, pixel art',
      backgroundImage: soggiornoImage,
      dialogues: [
        { id: 1, character: 'Narratore', text: 'Ciao, {{protagonistName}}!', type: 'dialogue' },
        { id: 2, character: 'Narratore', text: 'Oggi voglio raccontarti una storia.', type: 'dialogue' },
        { id: 3, character: 'Narratore', text: 'Una storia di coraggio, sacrificio, amicizia e magia.', type: 'dialogue' },
        { id: 4, character: 'Narratore', text: 'Una storia che verrà tramandata di generazione in generazione.', type: 'dialogue' },
        { id: 5, character: 'Narratore', text: 'O almeno fino al prossimo Natale.', type: 'dialogue' },
        { id: 6, character: 'Narratore', text: 'Questa è la straordinaria storia di come {{protagonistName}} ha salvato il Natale.', type: 'dialogue' },
        { id: 7, character: 'Narratore', text: 'Ovviamente, senza averlo minimamente chiesto.', type: 'dialogue' },
        { id: 8, character: 'Narratore', text: 'Tutto ebbe inizio durante una tranquilla vigilia di Natale...', type: 'dialogue' },
      ],
    },
    {
      id: 2,
      title: "Capitolo 1: Un'offerta di lavoro indesiderata",
      background: 'Soggiorno con camino e albero di Natale, pixel art',
      backgroundImage: soggiornoImage,
      dialogues: [
        { id: 9, character: 'Protagonista', text: 'Finalmente.', type: 'dialogue' },
        { id: 10, character: 'Protagonista', text: 'Una serata tranquilla, nessun impegno, nessun problema.', type: 'dialogue' },
        { id: 11, character: 'Protagonista', text: 'Non potrebbe andare meglio di così.', type: 'dialogue' },
        { id: 12, character: 'Protagonista', text: '...', type: 'dialogue' },
        { id: 13, character: 'Protagonista', text: "Perché l'ho detto?", type: 'dialogue' },
        { id: 14, character: 'Grumpo', text: 'Che schifo di sistema di trasporto.', type: 'dialogue' },
        { id: 15, character: 'Grumpo', text: 'Trecentoquarantasette anni di servizio e ancora niente ascensori.', type: 'dialogue' },
        { id: 16, character: 'Protagonista', text: 'Scusa... chi sei?', type: 'dialogue' },
        { id: 17, character: 'Grumpo', text: 'Grumpo. Responsabile delle risorse umane e della logistica del Polo Nord.', type: 'dialogue' },
        { id: 18, character: 'Protagonista', text: 'Del Polo Nord?', type: 'dialogue' },
        { id: 19, character: 'Grumpo', text: 'No, di quello Sud. Sono vestito così per carnevale.', type: 'dialogue' },
        { id: 20, character: 'Grumpo', text: 'Certo che del Polo Nord.', type: 'dialogue' },
        { id: 21, character: 'Grumpo', text: 'Confermi di chiamarti {{protagonistName}}?', type: 'dialogue' },
        { id: 22, character: 'Protagonista', text: 'Sì...', type: 'dialogue' },
        { id: 23, character: 'Grumpo', text: 'Perfetto. Congratulazioni per il nuovo incarico.', type: 'dialogue' },
        { id: 24, character: 'Protagonista', text: 'Quale incarico?', type: 'dialogue' },
        { id: 25, character: 'Grumpo', text: 'Babbo Natale.', type: 'dialogue' },
        { id: 26, character: 'Protagonista', text: '...', type: 'dialogue' },
        { id: 27, character: 'Protagonista', text: 'Come, scusa?', type: 'dialogue' },
        { id: 28, character: 'Grumpo', text: 'Il titolare è in malattia. Abbiamo bisogno di un sostituto.', type: 'dialogue' },
        { id: 29, character: 'Protagonista', text: 'E perché proprio io?', type: 'dialogue' },
        { id: 30, character: 'Grumpo', text: 'Abbiamo contattato tutte le persone disponibili.', type: 'dialogue' },
        { id: 31, character: 'Protagonista', text: 'E?', type: 'dialogue' },
        { id: 32, character: 'Grumpo', text: 'Alcune dormivano. Altre hanno finto di dormire. Una ci ha denunciati.', type: 'dialogue' },
        { id: 33, character: 'Grumpo', text: "Tu sei l'ultima persona ancora sveglia nella lista.", type: 'dialogue' },
        { id: 34, character: 'Protagonista', text: 'Non potete svegliare qualcun altro?', type: 'dialogue' },
        { id: 35, character: 'Grumpo', text: 'Abbiamo un regolamento molto severo sul rispetto del sonno.', type: 'dialogue' },
        { id: 36, character: 'Protagonista', text: 'Ma sei appena entrato in casa mia dal camino!', type: 'dialogue' },
        { id: 37, character: 'Grumpo', text: 'Articolo 12. Eccezioni operative.', type: 'dialogue' },
        {
          id: 38,
          character: 'Grumpo',
          text: "Allora, accetti l'incarico?",
          type: 'question',
          choices: [
            { text: 'Quanto mi pagate?', next: 'payment-choice' },
            { text: 'Non se ne parla.', next: 'refusal-choice' },
            { text: 'Ho bisogno di pensarci.', next: 'thinking-choice' },
          ],
        },
      ],
      choices: {
        'payment-choice': [
          { id: 39, character: 'Protagonista', text: 'Quanto mi pagate?', type: 'dialogue' },
          { id: 40, character: 'Grumpo', text: 'In esperienza.', type: 'dialogue' },
          { id: 41, character: 'Protagonista', text: 'Quindi niente?', type: 'dialogue' },
          { id: 42, character: 'Grumpo', text: 'Vedo che impari in fretta.', type: 'dialogue' },
        ],
        'refusal-choice': [
          { id: 43, character: 'Protagonista', text: 'Non se ne parla.', type: 'dialogue' },
          { id: 44, character: 'Grumpo', text: 'Perfetto. Segno entusiasmo moderato.', type: 'dialogue' },
        ],
        'thinking-choice': [
          { id: 45, character: 'Protagonista', text: 'Ho bisogno di pensarci.', type: 'dialogue' },
          { id: 46, character: 'Grumpo', text: 'Certamente.', type: 'dialogue' },
          { id: 47, character: 'Grumpo', text: 'Tempo scaduto.', type: 'dialogue' },
        ],
      },
    },
  ],

  ending: {
    heading: 'Questo è solo un assaggio!',
    body: 'Per scoprire come va a finire, crea la tua avventura personalizzata.',
  },
} satisfies DemoContent;
