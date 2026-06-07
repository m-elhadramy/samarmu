import { Component, OnInit } from '@angular/core';
import { LanguageService }  from './core/services/language.service';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(private langSvc: LanguageService) {}

  ngOnInit() {
    this.langSvc.init();
  }
}
