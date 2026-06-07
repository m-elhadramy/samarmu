import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService, AppLang } from '../../../core/services/language.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  mobileMenuOpen = false;

  navItems = [
    { key: 'NAV.HOME',     route: '/',              icon: 'pi pi-home'      },
    { key: 'NAV.SERVICES', route: '/services',      icon: 'pi pi-th-large'  },
    { key: 'NAV.TRACK',    route: '/suivi-dossier', icon: 'pi pi-search'    },
    { key: 'NAV.NEWS',     route: '/actualites',    icon: 'pi pi-megaphone' },
    { key: 'NAV.CONTACT',  route: '/contact',       icon: 'pi pi-envelope'  }
  ];

  langs: { code: AppLang; label: string; flag: string }[] = [
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
    { code: 'ar', label: 'AR', flag: '🇲🇷' }
  ];

  constructor(
    private router:   Router,
    public  langSvc:  LanguageService
  ) {}

  navigate(route: string) {
    this.router.navigate([route]);
    this.mobileMenuOpen = false;
  }

  goToLogin() {
    this.router.navigate(['/login']);
    this.mobileMenuOpen = false;
  }

  switchLang(lang: AppLang) {
    this.langSvc.switchLang(lang);
  }

  get otherLang() {
    return this.langSvc.currentLang === 'fr'
      ? { code: 'ar' as AppLang, label: 'العربية', flag: '🇲🇷' }
      : { code: 'fr' as AppLang, label: 'Français', flag: '🇫🇷' };
  }
}
