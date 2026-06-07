import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'done' | 'error';
  progress: number;
}

@Component({
  selector: 'app-document-upload',
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.scss'],
  providers: [MessageService],
})
export class DocumentUploadComponent {
  form: FormGroup;
  uploadedFiles: UploadedFile[] = [];
  isDragging = false;

  documentTypes = [
    { label: 'Diplôme / Certificat', value: 'diplome' },
    { label: 'Pièce d\'identité', value: 'identite' },
    { label: 'Attestation de travail', value: 'attestation' },
    { label: 'Justificatif de cotisation', value: 'cotisation' },
    { label: 'Autre document', value: 'autre' },
  ];

  applicationRefs = [
    { label: 'DOS-2024-001 — Dr. Ahmed Ould Salem', value: 'DOS-2024-001' },
    { label: 'DOS-2024-002 — Dr. Mariem Mint Bah', value: 'DOS-2024-002' },
    { label: 'DOS-2024-006 — Dr. Aissata Sy', value: 'DOS-2024-006' },
  ];

  constructor(private fb: FormBuilder, private messageService: MessageService) {
    this.form = this.fb.group({
      dossierRef: [null, Validators.required],
      documentType: [null, Validators.required],
      description: [''],
    });
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.addFiles(Array.from(input.files));
    }
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
    const files = event.dataTransfer?.files;
    if (files) this.addFiles(Array.from(files));
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(): void {
    this.isDragging = false;
  }

  removeFile(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  private addFiles(files: File[]): void {
    for (const file of files) {
      const uploaded: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'uploading',
        progress: 0,
      };
      this.uploadedFiles.push(uploaded);
      this.simulateUpload(uploaded);
    }
  }

  private simulateUpload(file: UploadedFile): void {
    const interval = setInterval(() => {
      file.progress += 20;
      if (file.progress >= 100) {
        file.progress = 100;
        file.status = 'done';
        clearInterval(interval);
      }
    }, 200);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    return `${(bytes / 1024 / 1024).toFixed(1)} Mo`;
  }

  getFileIcon(type: string): string {
    if (type.includes('pdf')) return 'pi pi-file-pdf';
    if (type.includes('image')) return 'pi pi-image';
    if (type.includes('word') || type.includes('document')) return 'pi pi-file-word';
    return 'pi pi-file';
  }

  onSubmit(): void {
    if (this.form.invalid || this.uploadedFiles.length === 0) {
      this.form.markAllAsTouched();
      this.messageService.add({ severity: 'warn', summary: 'Attention', detail: 'Remplissez le formulaire et ajoutez au moins un document.' });
      return;
    }
    this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Documents soumis avec succès.' });
    this.form.reset();
    this.uploadedFiles = [];
  }
}
