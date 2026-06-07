import { Component, OnInit } from '@angular/core';

export type AppStatus = 'approved' | 'pending' | 'rejected' | 'draft' | 'review';
export type AppType = 'adhesion' | 'formation' | 'attestation' | 'cotisation' | 'autre';

export interface Application {
  id: string;
  reference: string;
  applicant: string;
  type: AppType;
  status: AppStatus;
  submittedAt: string;
  updatedAt: string;
  priority: 'haute' | 'normale' | 'basse';
  description: string;
}

@Component({
  selector: 'app-applications-list',
  templateUrl: './applications-list.component.html',
  styleUrls: ['./applications-list.component.scss'],
})
export class ApplicationsListComponent implements OnInit {
  applications: Application[] = [];
  loading = false;
  selectedApplication: Application | null = null;
  showDetail = false;

  typeOptions = [
    { label: 'Adhésion', value: 'adhesion' },
    { label: 'Formation', value: 'formation' },
    { label: 'Attestation', value: 'attestation' },
    { label: 'Cotisation', value: 'cotisation' },
  ];

  statusOptions = [
    { label: 'Approuvé', value: 'approved' },
    { label: 'En attente', value: 'pending' },
    { label: 'Rejeté', value: 'rejected' },
    { label: 'Brouillon', value: 'draft' },
    { label: 'En révision', value: 'review' },
  ];

  ngOnInit(): void { this.loadApplications(); }

  loadApplications(): void {
    this.loading = true;
    setTimeout(() => {
      this.applications = this.getMockData();
      this.loading = false;
    }, 500);
  }

  getStatusSeverity(status: AppStatus): string {
    const map: Record<AppStatus, string> = {
      approved: 'success', pending: 'warning',
      rejected: 'danger', draft: 'secondary', review: 'info',
    };
    return map[status];
  }

  getStatusLabel(status: AppStatus): string {
    const map: Record<AppStatus, string> = {
      approved: 'Approuvé', pending: 'En attente',
      rejected: 'Rejeté', draft: 'Brouillon', review: 'En révision',
    };
    return map[status];
  }

  getTypeLabel(type: AppType): string {
    const map: Record<AppType, string> = {
      adhesion: 'Adhésion', formation: 'Formation',
      attestation: 'Attestation', cotisation: 'Cotisation', autre: 'Autre',
    };
    return map[type];
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  openDetail(app: Application): void {
    this.selectedApplication = { ...app };
    this.showDetail = true;
  }

  private getMockData(): Application[] {
    return [
      { id: '1', reference: 'DOS-2024-001', applicant: 'Dr. Ahmed Ould Salem', type: 'adhesion', status: 'approved', submittedAt: '2024-01-15', updatedAt: '2024-01-20', priority: 'normale', description: 'Demande d\'adhésion initiale en tant que membre spécialiste.' },
      { id: '2', reference: 'DOS-2024-002', applicant: 'Dr. Mariem Mint Bah', type: 'formation', status: 'pending', submittedAt: '2024-02-03', updatedAt: '2024-02-03', priority: 'haute', description: 'Inscription au programme de formation continue en réanimation.' },
      { id: '3', reference: 'DOS-2024-003', applicant: 'Dr. Khalil Ould Ahmed', type: 'attestation', status: 'review', submittedAt: '2024-02-10', updatedAt: '2024-02-14', priority: 'normale', description: 'Demande d\'attestation de membre actif.' },
      { id: '4', reference: 'DOS-2024-004', applicant: 'Dr. Fatima Diallo', type: 'cotisation', status: 'rejected', submittedAt: '2024-02-20', updatedAt: '2024-02-22', priority: 'basse', description: 'Dossier incomplet — documents manquants.' },
      { id: '5', reference: 'DOS-2024-005', applicant: 'Dr. Ibrahim Hadrami', type: 'formation', status: 'draft', submittedAt: '2024-03-01', updatedAt: '2024-03-01', priority: 'normale', description: 'Formation avancée en médecine d\'urgence pédiatrique.' },
      { id: '6', reference: 'DOS-2024-006', applicant: 'Dr. Aissata Sy', type: 'adhesion', status: 'pending', submittedAt: '2024-03-05', updatedAt: '2024-03-05', priority: 'haute', description: 'Nouvelle demande d\'adhésion avec justificatifs complets.' },
      { id: '7', reference: 'DOS-2024-007', applicant: 'Dr. Mokhtar Mousa', type: 'attestation', status: 'approved', submittedAt: '2024-03-08', updatedAt: '2024-03-10', priority: 'normale', description: 'Attestation pour déplacement professionnel.' },
      { id: '8', reference: 'DOS-2024-008', applicant: 'Dr. Nafissatou Ba', type: 'cotisation', status: 'pending', submittedAt: '2024-03-12', updatedAt: '2024-03-12', priority: 'basse', description: 'Régularisation de cotisation annuelle 2024.' },
    ];
  }
}
