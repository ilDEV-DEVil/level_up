export interface Package {
  id: string;
  workingName: string;
  tagline: string;
  price: string;
}

export interface PackageValue {
  value: string;
  status: 'confirmed' | 'tbd';
}

export interface PackageComparisonRow {
  label: string;
  // Un valore per pacchetto, nello stesso ordine di PACKAGES
  values: PackageValue[];
}

export interface Occasion {
  id: string;
  label: string;
  icon?: string;
  image?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  id: string;
  order: number;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface DemoCharacter {
  name: string; // può contenere i token {{protagonistName}} / {{narratorName}}
  image?: string; // ritratto reale, se disponibile — altrimenti PlaceholderImage
}

export interface DemoDialogueStep {
  id: number;
  character: string; // chiave in DemoContent.characters
  text: string;
  type: 'dialogue';
}

export interface DemoQuestionChoice {
  text: string;
  next: string; // chiave in DemoChapter.choices
}

export interface DemoQuestionStep {
  id: number;
  character: string;
  text: string;
  type: 'question';
  choices: DemoQuestionChoice[];
}

export type DemoStep = DemoDialogueStep | DemoQuestionStep;

export interface DemoChapter {
  id: number;
  title: string;
  background: string; // label per PlaceholderImage quando backgroundImage non è disponibile
  backgroundImage?: string; // sfondo reale, se disponibile
  dialogues: DemoStep[];
  choices?: Record<string, DemoDialogueStep[]>;
}

export interface DemoContent {
  title: string;
  subtitle: string;
  disclaimer: string;
  backgroundMusic?: string;
  characters: Record<string, DemoCharacter>;
  chapters: DemoChapter[];
  ending: {
    heading: string;
    body: string;
  };
}
