import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { LayoutsModule } from '../../layouts/layouts.module';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';
import { MessageService } from 'primeng/api';

@NgModule({
  declarations: [LoginComponent],
  imports: [SharedModule, LayoutsModule, AuthRoutingModule],
  providers: [MessageService],
})
export class AuthModule {}
