import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';

export interface AppUser {
  id: number;
  name: string;
  email: string;
  specialty: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  membershipId: string;
}

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
  providers: [MessageService, ConfirmationService],
})
export class UsersListComponent implements OnInit {
  users: AppUser[] = [];
  loading = false;
  globalFilter = '';

  showDialog = false;
  selectedUser: AppUser | null = null;

  statusOptions = [
    { label: 'Actif', value: 'active' },
    { label: 'Inactif', value: 'inactive' },
    { label: 'En attente', value: 'pending' },
  ];

  roleOptions = [
    { label: 'Membre', value: 'membre' },
    { label: 'Modérateur', value: 'moderateur' },
    { label: 'Admin', value: 'admin' },
  ];

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    setTimeout(() => {
      this.users = this.getMockUsers();
      this.loading = false;
    }, 600);
  }

  viewUser(user: AppUser): void {
    this.selectedUser = { ...user };
    this.showDialog = true;
  }

  getStatusSeverity(status: string): string {
    const map: Record<string, string> = {
      active: 'success',
      inactive: 'danger',
      pending: 'warning',
    };
    return map[status] || 'info';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      active: 'Actif',
      inactive: 'Inactif',
      pending: 'En attente',
    };
    return map[status] || status;
  }

  private getMockUsers(): AppUser[] {
    return [
      { id: 1, name: 'Dr. Ahmed Ould Salem', email: 'a.salem@smarmu.mr', specialty: 'Anesthésie-Réanimation', role: 'admin', status: 'active', joinDate: '2021-03-15', membershipId: 'SMR-2021-001' },
      { id: 2, name: 'Dr. Mariem Mint Bah', email: 'm.bah@smarmu.mr', specialty: 'Médecine d\'Urgence', role: 'membre', status: 'active', joinDate: '2022-01-10', membershipId: 'SMR-2022-018' },
      { id: 3, name: 'Dr. Khalil Ould Ahmed', email: 'k.ahmed@smarmu.mr', specialty: 'Réanimation médicale', role: 'moderateur', status: 'active', joinDate: '2020-07-22', membershipId: 'SMR-2020-004' },
      { id: 4, name: 'Dr. Fatima Diallo', email: 'f.diallo@smarmu.mr', specialty: 'Soins intensifs', role: 'membre', status: 'pending', joinDate: '2024-02-28', membershipId: 'SMR-2024-087' },
      { id: 5, name: 'Dr. Ibrahim Ould Hadrami', email: 'i.hadrami@smarmu.mr', specialty: 'Anesthésie-Réanimation', role: 'membre', status: 'inactive', joinDate: '2019-11-05', membershipId: 'SMR-2019-002' },
      { id: 6, name: 'Dr. Aissata Sy', email: 'a.sy@smarmu.mr', specialty: 'Médecine d\'Urgence', role: 'membre', status: 'active', joinDate: '2023-06-14', membershipId: 'SMR-2023-045' },
      { id: 7, name: 'Dr. Mokhtar Ould Mousa', email: 'm.mousa@smarmu.mr', specialty: 'Réanimation médicale', role: 'membre', status: 'active', joinDate: '2022-09-30', membershipId: 'SMR-2022-061' },
      { id: 8, name: 'Dr. Nafissatou Ba', email: 'n.ba@smarmu.mr', specialty: 'Soins intensifs', role: 'membre', status: 'pending', joinDate: '2024-04-01', membershipId: 'SMR-2024-102' },
    ];
  }
}
