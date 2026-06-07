import { NgModule }             from '@angular/core';
import { CommonModule }         from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule }         from '@angular/router';
import { TranslateModule }      from '@ngx-translate/core';

// PrimeNG
import { ButtonModule }         from 'primeng/button';
import { InputTextModule }      from 'primeng/inputtext';
import { CardModule }           from 'primeng/card';
import { MenubarModule }        from 'primeng/menubar';
import { TimelineModule }       from 'primeng/timeline';
import { TableModule }          from 'primeng/table';
import { TagModule }            from 'primeng/tag';
import { BadgeModule }          from 'primeng/badge';
import { ToastModule }          from 'primeng/toast';
import { DropdownModule }       from 'primeng/dropdown';
import { FileUploadModule }     from 'primeng/fileupload';
import { PasswordModule }       from 'primeng/password';
import { InputTextareaModule }  from 'primeng/inputtextarea';
import { DividerModule }        from 'primeng/divider';
import { ChipModule }           from 'primeng/chip';

// Routing
import { PublicRoutingModule }  from './public-routing.module';

// Layout
import { PublicLayoutComponent }  from './layout/public-layout/public-layout.component';
import { NavbarComponent }        from './layout/navbar/navbar.component';
import { FooterComponent }        from './layout/footer/footer.component';

// Pages
import { HomeComponent }          from './pages/home/home.component';
import { ServicesComponent }      from './pages/services/services.component';
import { ServiceDetailComponent } from './pages/service-detail/service-detail.component';
import { CreateRequestComponent } from './pages/create-request/create-request.component';
import { TrackRequestComponent }  from './pages/track-request/track-request.component';
import { ContactComponent }       from './pages/contact/contact.component';
import { LoginComponent }         from './pages/login/login.component';

@NgModule({
  declarations: [
    PublicLayoutComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    ServicesComponent,
    ServiceDetailComponent,
    CreateRequestComponent,
    TrackRequestComponent,
    ContactComponent,
    LoginComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    PublicRoutingModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    MenubarModule,
    TimelineModule,
    TableModule,
    TagModule,
    BadgeModule,
    ToastModule,
    DropdownModule,
    FileUploadModule,
    PasswordModule,
    InputTextareaModule,
    DividerModule,
    ChipModule,
    TranslateModule,
  ]
})
export class PublicModule {}
