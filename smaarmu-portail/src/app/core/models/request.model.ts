export type RequestStatus = 'SOUMIS' | 'EN_COURS' | 'VALIDE' | 'REFUSE';

export interface RequestStep {
  label: string;
  date?: string;
  status: 'done' | 'active' | 'pending';
}

export interface DemandeSuivi {
  numero: string;
  service: string;
  dateSoumission: string;
  statut: RequestStatus;
  nom: string;
  prenom: string;
  steps: RequestStep[];
}
