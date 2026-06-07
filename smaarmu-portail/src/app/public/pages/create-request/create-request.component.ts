import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MOCK_SERVICES } from '../../../core/data/mock-data';
import { Service } from '../../../core/models/service.model';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-create-request',
  templateUrl: './create-request.component.html',
  styleUrls: ['./create-request.component.scss'],
  providers: [MessageService]
})
export class CreateRequestComponent implements OnInit {
  service:      Service | undefined;
  form!:        FormGroup;
  submitted     = false;
  uploadedFiles: File[] = [];
  success       = false;
  refNumber     = '';

  constructor(
    private route:   ActivatedRoute,
    private router:  Router,
    private fb:      FormBuilder,
    private msgSvc:  MessageService
  ) {}

  ngOnInit() {
    const code = this.route.snapshot.paramMap.get('code');
    this.service = MOCK_SERVICES.find(s => s.code === code);
    if (!this.service) this.router.navigate(['/services']);

    this.form = this.fb.group({
      nom:        ['', [Validators.required, Validators.minLength(2)]],
      prenom:     ['', [Validators.required, Validators.minLength(2)]],
      cin:        ['', [Validators.required]],
      email:      ['', [Validators.required, Validators.email]],
      telephone:  ['', [Validators.required]],
      adresse:    ['', Validators.required],
      commentaire:['']
    });
  }

  onFileSelect(event: any) {
    this.uploadedFiles = [...this.uploadedFiles, ...event.files];
  }

  onFileRemove(file: File) {
    this.uploadedFiles = this.uploadedFiles.filter(f => f !== file);
  }

  submit() {
    this.submitted = true;
    if (this.form.invalid) return;
    this.refNumber = 'SMR-2024-' + Math.floor(10000 + Math.random() * 90000);
    this.success   = true;
    this.msgSvc.add({ severity: 'success', summary: 'Demande soumise', detail: 'Numero de reference : ' + this.refNumber });
  }

  trackRequest() {
    this.router.navigate(['/suivi-dossier'], { queryParams: { numero: this.refNumber } });
  }

  get f() { return this.form.controls; }
}
