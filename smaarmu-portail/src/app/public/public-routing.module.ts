import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicLayoutComponent }    from './layout/public-layout/public-layout.component';
import { HomeComponent }            from './pages/home/home.component';
import { ServicesComponent }        from './pages/services/services.component';
import { ServiceDetailComponent }   from './pages/service-detail/service-detail.component';
import { CreateRequestComponent }   from './pages/create-request/create-request.component';
import { TrackRequestComponent }    from './pages/track-request/track-request.component';
import { ContactComponent }         from './pages/contact/contact.component';
import { LoginComponent }           from './pages/login/login.component';

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '',               component: HomeComponent,          title: 'SMARMU — Accueil'           },
      { path: 'services',       component: ServicesComponent,      title: 'Services — SMARMU'          },
      { path: 'services/:code', component: ServiceDetailComponent, title: 'Détail service — SMARMU'    },
      { path: 'faire-demande/:code', component: CreateRequestComponent, title: 'Faire une demande — SMARMU' },
      { path: 'suivi-dossier',  component: TrackRequestComponent,  title: 'Suivi dossier — SMARMU'    },
      { path: 'contact',        component: ContactComponent,       title: 'Contact — SMARMU'           },
    ]
  },
  { path: 'login', component: LoginComponent, title: 'Connexion — SMARMU' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule {}
