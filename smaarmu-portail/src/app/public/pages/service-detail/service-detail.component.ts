import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MOCK_SERVICES } from '../../../core/data/mock-data';
import { Service } from '../../../core/models/service.model';

@Component({
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss']
})
export class ServiceDetailComponent implements OnInit {
  service: Service | undefined;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const code = this.route.snapshot.paramMap.get('code');
    this.service = MOCK_SERVICES.find(s => s.code === code);
    if (!this.service) this.router.navigate(['/services']);
  }

  makeRequest() {
    this.router.navigate(['/faire-demande', this.service!.code]);
  }
}
