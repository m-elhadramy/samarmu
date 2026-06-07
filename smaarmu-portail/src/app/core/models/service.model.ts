export interface Service {
  id: number;
  code: string;
  title: string;
  titleAr?: string;
  category: string;
  description: string;
  icon: string;
  conditions: string[];
  documents: string[];
  delai: string;
  frais: string;
}

export interface ServiceCategory {
  label: string;
  value: string;
  icon: string;
}
