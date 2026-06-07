import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  links = [
    { label: 'NAV.HOME',     route: '/'              },
    { label: 'NAV.SERVICES', route: '/services'      },
    { label: 'NAV.TRACK',    route: '/suivi-dossier' },
    { label: 'NAV.CONTACT',  route: '/contact'       },
    { label: 'NAV.LOGIN',    route: '/login'         }
  ];
}
