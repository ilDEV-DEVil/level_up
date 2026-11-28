import type { Package, PackageComparisonRow } from './types';

// Info essenziali per pacchetto — nome, tagline breve, prezzo.
// I dettagli di confronto vivono in PACKAGE_COMPARISON (stesso ordine).
export const PACKAGES: Package[] = [
  {
    id: 'natale',
    workingName: 'Natale',
    tagline: 'Trama natalizia predefinita',
    price: '49,99',
  },
  {
    id: 'personalizzato',
    workingName: 'Personalizzato',
    tagline: 'Storia su misura',
    price: '69,99',
  },
  {
    id: 'completo',
    workingName: 'Completo',
    tagline: 'L\'avventura più ricca',
    price: '79,99',
  },
];

// Righe di confronto, fedeli alla tabella commerciale della spec (sezione 3).
// L'ordine dei "values" corrisponde all'ordine di PACKAGES sopra.
export const PACKAGE_COMPARISON: PackageComparisonRow[] = [
  {
    label: 'Trama',
    values: [
      { value: 'Natalizia predefinita', status: 'confirmed' },
      { value: 'Su misura', status: 'confirmed' },
      { value: 'Su misura', status: 'confirmed' },
    ],
  },
  {
    label: 'Personaggi',
    values: [
      { value: 'Da confermare', status: 'tbd' },
      { value: '3', status: 'confirmed' },
      { value: 'Fino a 6', status: 'confirmed' },
    ],
  },
  {
    label: 'Capitoli',
    values: [
      { value: 'Da confermare', status: 'tbd' },
      { value: '3 (uno per personaggio)', status: 'confirmed' },
      { value: 'Da confermare', status: 'tbd' },
    ],
  },
  {
    label: 'Scelte multiple',
    values: [
      { value: 'Da confermare', status: 'tbd' },
      { value: 'No', status: 'confirmed' },
      { value: 'Sì', status: 'confirmed' },
    ],
  },
  {
    label: 'Video integrati',
    values: [
      { value: 'Da confermare', status: 'tbd' },
      { value: 'Da confermare', status: 'tbd' },
      { value: 'Sì, in ogni capitolo', status: 'confirmed' },
    ],
  },
  {
    label: 'Dispositivi',
    values: [
      { value: 'Da confermare', status: 'tbd' },
      { value: 'Desktop/PC', status: 'confirmed' },
      { value: 'Desktop/PC e mobile', status: 'confirmed' },
    ],
  },
];
