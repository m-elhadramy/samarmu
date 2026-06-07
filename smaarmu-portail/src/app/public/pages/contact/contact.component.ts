import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  providers: [MessageService]
})
export class ContactComponent {
  form:      FormGroup;
  submitted  = false;
  sent       = false;

  subjects = [
    { label: "Demande d'information generale", value: 'info'       },
    { label: 'Probleme avec une demande',       value: 'demande'   },
    { label: 'Adhesion a la SMARMU',            value: 'adhesion'  },
    { label: 'Suggestion ou reclamation',       value: 'reclamation' },
    { label: 'Autre',                           value: 'autre'     }
  ];

  infos = [
    { icon: 'pi pi-map-marker', label: 'Adresse',   value: 'Immeuble Administratif, Tevragh-Zeina, Nouakchott, Mauritanie' },
    { icon: 'pi pi-phone',      label: 'Telephone', value: '+222 45 25 XX XX' },
    { icon: 'pi pi-envelope',   label: 'Email',     value: 'contact@smarmu.mr' },
    { icon: 'pi pi-clock',      label: 'Horaires',  value: 'Dim-Jeu : 08h00 - 16h00' }
  ];

  constructor(private fb: FormBuilder, private msgSvc: MessageService) {
    this.form = this.fb.group({
      nom:     ['', Validators.required],
      email:   ['', [Validators.required, Validators.email]],
      sujet:   ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  submit() {
    this.submitted = true;
    if (this.form.invalid) return;
    this.sent = true;
    this.msgSvc.add({ severity: 'success', summary: 'Message envoye', detail: 'Nous vous repondrons dans les meilleurs delais.' });
  }

  get f() { return this.form.controls; }
}
