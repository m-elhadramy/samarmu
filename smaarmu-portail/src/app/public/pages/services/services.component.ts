import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MOCK_SERVICES } from '../../../core/data/mock-data';
import { Service } from '../../../core/models/service.model';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  allServices: Service[] = MOCK_SERVICES;
  filtered:    Service[] = MOCK_SERVICES;
  searchTerm   = '';

  categories = [
    { label: 'Tous',         value: ''             },
    { label: 'Santé',        value: 'sante'        },
    { label: 'Adhésion',     value: 'adhesion'     },
    { label: 'Formation',    value: 'formation'    },
    { label: 'Scientifique', value: 'scientifique' },
    { label: 'Réclamation',  value: 'reclamation'  }
  ];
  activeCategory = '';

  constructor(private router: Router) {}

  filter() {
    this.filtered = this.allServices.filter(s => {
      const matchCat    = !this.activeCategory || s.category === this.activeCategory;
      const matchSearch = !this.searchTerm || s.title.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  selectCategory(cat: string) {
    this.activeCategory = cat;
    this.filter();
  }

  goToDetail(code: string) {
    this.router.navigate(['/services', code]);
  }
}
