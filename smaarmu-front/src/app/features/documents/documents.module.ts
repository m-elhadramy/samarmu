import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DocumentsRoutingModule } from './documents-routing.module';
import { DocumentUploadComponent } from './document-upload/document-upload.component';
import { MessageService } from 'primeng/api';

@NgModule({
  declarations: [DocumentUploadComponent],
  imports: [SharedModule, DocumentsRoutingModule],
  providers: [MessageService],
})
export class DocumentsModule {}
