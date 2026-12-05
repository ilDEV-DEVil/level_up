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

export interface DemoContentStep {
  id: string;
  character?: string;
  dialogue: string;
}

export interface DemoChapterContent {
  id: string;
  title: string;
  ambientationDescription: string;
  dialogueSteps: DemoContentStep[];
}
