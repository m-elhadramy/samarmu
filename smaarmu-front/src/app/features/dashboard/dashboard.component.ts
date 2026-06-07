import { Component, OnInit } from '@angular/core';

interface KpiCard {
  label: string;
  value: string | number;
  icon: string;
  color: string;
  bgColor: string;
  trend: string;
  trendUp: boolean;
}

interface RecentActivity {
  user: string;
  action: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'danger';
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  kpiCards: KpiCard[] = [
    { label: 'Membres actifs', value: 1248, icon: 'pi pi-users', color: '#00BFCF', bgColor: '#E8F9FB', trend: '+8.2% ce mois', trendUp: true },
    { label: 'Dossiers en cours', value: 87, icon: 'pi pi-folder-open', color: '#0D2B52', bgColor: '#E8EFF8', trend: '+3 cette semaine', trendUp: true },
    { label: 'Documents soumis', value: 342, icon: 'pi pi-file', color: '#7C3AED', bgColor: '#F3EEFF', trend: '+12% vs mois dernier', trendUp: true },
    { label: 'Dossiers rejetés', value: 14, icon: 'pi pi-times-circle', color: '#E63946', bgColor: '#FEF0F1', trend: '-2 vs semaine passée', trendUp: false },
  ];

  recentActivities: RecentActivity[] = [
    { user: 'Dr. Ahmed Ould Salem', action: 'a soumis un nouveau dossier de formation', time: 'Il y a 5 min', type: 'info' },
    { user: 'Admin', action: 'a approuvé le dossier de Dr. Mariem Mint Bah', time: 'Il y a 18 min', type: 'success' },
    { user: 'Dr. Khalil Ould Ahmed', action: 'a téléchargé son attestation', time: 'Il y a 1h', type: 'info' },
    { user: 'Système', action: 'a envoyé les rappels de cotisation mensuelle', time: 'Il y a 2h', type: 'warning' },
    { user: 'Admin', action: 'a rejeté le dossier incomplet de Dr. Fatima', time: 'Il y a 3h', type: 'danger' },
    { user: 'Dr. Ibrahim Diallo', action: 'a mis à jour ses informations personnelles', time: 'Il y a 4h', type: 'info' },
  ];

  applicationStats = [
    { label: 'Approuvés', value: 68, color: '#22C55E' },
    { label: 'En attente', value: 87, color: '#F59E0B' },
    { label: 'Rejetés', value: 14, color: '#E63946' },
    { label: 'Brouillons', value: 23, color: '#94A3B8' },
  ];

  membersBySpecialty = [
    { specialty: 'Anesthésie-Réanimation', count: 487, pct: 39 },
    { specialty: "Médecine d'Urgence", count: 356, pct: 29 },
    { specialty: 'Réanimation médicale', count: 241, pct: 19 },
    { specialty: 'Soins intensifs', count: 164, pct: 13 },
  ];

  ngOnInit(): void {}
}
