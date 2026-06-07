import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavItem[];
  badge?: string;
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { label: 'Tableau de bord', icon: 'pi pi-th-large', route: '/dashboard' },
    { label: 'Utilisateurs', icon: 'pi pi-users', route: '/users' },
    { label: 'Dossiers', icon: 'pi pi-folder', route: '/applications', badge: '12' },
    { label: 'Documents', icon: 'pi pi-file', route: '/documents' },
    {
      label: 'Administration',
      icon: 'pi pi-cog',
      expanded: false,
      children: [
        { label: 'Paramètres', icon: 'pi pi-sliders-h', route: '/admin/settings' },
        { label: 'Rôles & Permissions', icon: 'pi pi-shield', route: '/admin/roles' },
        { label: 'Journaux', icon: 'pi pi-list', route: '/admin/logs' },
      ],
    },
    { label: 'Rapports', icon: 'pi pi-chart-bar', route: '/reports' },
  ];

  constructor(public authService: AuthService, private router: Router) {}

  toggleGroup(item: NavItem): void {
    item.expanded = !item.expanded;
  }

  isActive(route?: string): boolean {
    if (!route) return false;
    return this.router.url.startsWith(route);
  }

  logout(): void {
    this.authService.logout();
  }
}
