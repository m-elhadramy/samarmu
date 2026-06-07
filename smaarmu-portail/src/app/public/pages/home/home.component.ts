import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MOCK_SERVICES, NEWS_ITEMS, STATS } from '../../../core/data/mock-data';
import { Service } from '../../../core/models/service.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  services: Service[]      = MOCK_SERVICES.slice(0, 6);
  newsItems                = NEWS_ITEMS;
  stats                    = STATS;
  trackingNumber           = '';

  quickLinks = [
    { label: 'Soumettre une demande',   icon: 'pi pi-plus-circle', route: '/services',      color: 'teal' },
    { label: 'Suivre mon dossier',      icon: 'pi pi-search',      route: '/suivi-dossier', color: 'blue' },
    { label: 'Télécharger formulaires', icon: 'pi pi-download',    route: '/services',      color: 'red' },
    { label: 'Contacter la société',    icon: 'pi pi-phone',       route: '/contact',       color: 'teal-dark' }
  ];

  constructor(private router: Router) {}

  trackDossier() {
    if (this.trackingNumber.trim()) {
      this.router.navigate(['/suivi-dossier'], { queryParams: { numero: this.trackingNumber.trim() } });
    }
  }

  goToService(code: string) {
    this.router.navigate(['/services', code]);
  }
}
