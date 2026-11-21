export interface PackageFeature {
  label: string;
  status: 'confirmed' | 'tbd';
}

export interface Package {
  id: string;
  workingName: string;
  tagline: string;
  description: string;
  features: PackageFeature[];
  price: string;
  note?: string;
}

export interface Occasion {
  id: string;
  label: string;
  icon?: string;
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
