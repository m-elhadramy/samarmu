import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers: [MessageService]
})
export class LoginComponent {
  form:      FormGroup;
  submitted  = false;
  loading    = false;

  constructor(
    private fb:     FormBuilder,
    private router: Router,
    private msgSvc: MessageService
  ) {
    this.form = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  login() {
    this.submitted = true;
    if (this.form.invalid) return;
    this.loading = true;

    setTimeout(() => {
      this.loading = false;
      this.msgSvc.add({ severity: 'success', summary: 'Connexion reussie', detail: 'Bienvenue sur votre espace membre.' });
      setTimeout(() => this.router.navigate(['/']), 1200);
    }, 1500);
  }

  get f() { return this.form.controls; }
}
