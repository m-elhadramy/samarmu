import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MOCK_DEMANDES } from '../../../core/data/mock-data';
import { DemandeSuivi } from '../../../core/models/request.model';

@Component({
  selector: 'app-track-request',
  templateUrl: './track-request.component.html',
  styleUrls: ['./track-request.component.scss']
})
export class TrackRequestComponent implements OnInit {
  form!:      FormGroup;
  submitted   = false;
  searched    = false;
  result:     DemandeSuivi | null = null;

  statusLabels: Record<string, string> = {
    SOUMIS:   'Soumis',
    EN_COURS: 'En cours de traitement',
    VALIDE:   'Valide',
    REFUSE:   'Refuse'
  };

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {}

  ngOnInit() {
    this.form = this.fb.group({
      numero: ['', [Validators.required]]
    });

    this.route.queryParams.subscribe(params => {
      if (params['numero']) {
        this.form.patchValue({ numero: params['numero'] });
        this.search();
      }
    });
  }

  search() {
    this.submitted = true;
    if (this.form.invalid) return;
    const num  = this.form.value.numero.trim();
    this.result = MOCK_DEMANDES.find((d: DemandeSuivi) => d.numero === num) || null;
    this.searched = true;
  }

  getStatusClass(statut: string): string {
    const map: Record<string, string> = {
      SOUMIS: 'soumis', EN_COURS: 'encours', VALIDE: 'valide', REFUSE: 'refuse'
    };
    return map[statut] || '';
  }
}
