import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BotService } from '../../../services/bot.service';

@Component({
  selector: 'app-create-bot',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatInputModule, MatButtonModule, MatSelectModule,
    MatIconModule, MatProgressSpinnerModule
  ],
  template: `
    <div class="page-container">
      <div class="page-header">
        <a routerLink="/dashboard" class="back-link">
          <mat-icon>arrow_back</mat-icon> Dashboard
        </a>
        <h1>Create New Bot</h1>
        <p>Configure a Dialogflow agent as a managed bot</p>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="submit()">
          <mat-form-field appearance="outline">
            <mat-label>Bot Name</mat-label>
            <input matInput formControlName="botName" placeholder="My Support Bot">
            @if (form.get('botName')?.invalid && form.get('botName')?.touched) {
              <mat-error>Bot name is required (2+ characters)</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Dialogflow Project ID</mat-label>
            <input matInput formControlName="projectId" placeholder="my-dialogflow-project-123">
            <mat-hint>Found in your Google Cloud Console</mat-hint>
            @if (form.get('projectId')?.invalid && form.get('projectId')?.touched) {
              <mat-error>Project ID is required</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Language Code</mat-label>
            <mat-select formControlName="languageCode">
              <mat-option value="en">English (en)</mat-option>
              <mat-option value="es">Spanish (es)</mat-option>
              <mat-option value="fr">French (fr)</mat-option>
              <mat-option value="de">German (de)</mat-option>
              <mat-option value="ar">Arabic (ar)</mat-option>
              <mat-option value="zh">Chinese (zh)</mat-option>
              <mat-option value="ur">Urdu (ur)</mat-option>
            </mat-select>
          </mat-form-field>

          <!-- Credential file upload -->
          <div class="upload-section">
            <h3>Service Account Credentials</h3>
            <p>Upload the JSON key file for your Dialogflow service account. It will be encrypted before storage.</p>

            <div class="upload-zone"
                 [class.has-file]="selectedFile"
                 [class.drag-over]="isDragging"
                 (dragover)="onDragOver($event)"
                 (dragleave)="isDragging = false"
                 (drop)="onDrop($event)"
                 (click)="fileInput.click()">
              <input #fileInput type="file" accept=".json" (change)="onFileChange($event)" hidden>
              @if (selectedFile) {
                <div class="file-info">
                  <mat-icon class="file-ok">check_circle</mat-icon>
                  <span>{{ selectedFile.name }}</span>
                  <small>{{ (selectedFile.size / 1024).toFixed(1) }} KB</small>
                </div>
              } @else {
                <mat-icon>upload_file</mat-icon>
                <span>Drop JSON file here or click to browse</span>
                <small>Max 1MB · .json only</small>
              }
            </div>

            @if (fileError) {
              <div class="field-error">{{ fileError }}</div>
            }
          </div>

          @if (errorMsg) {
            <div class="error-banner">{{ errorMsg }}</div>
          }
          @if (successMsg) {
            <div class="success-banner">{{ successMsg }}</div>
          }

          <div class="form-actions">
            <button mat-stroked-button type="button" routerLink="/dashboard">Cancel</button>
            <button mat-raised-button type="submit"
                    [disabled]="loading || form.invalid || !selectedFile" class="submit-btn">
              @if (loading) { <mat-spinner diameter="20"></mat-spinner> }
              @else { <mat-icon>add</mat-icon> Create Bot }
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      min-height: 100vh; background: #0d1117;
      padding: 40px; max-width: 640px; margin: 0 auto;
    }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px;
      color: rgba(255,255,255,0.5); text-decoration: none; font-size: 14px;
      margin-bottom: 24px; transition: color 0.2s;
    }
    .back-link:hover { color: white; }
    .page-header h1 { color: white; font-size: 28px; font-weight: 700; margin: 0 0 8px; }
    .page-header p { color: rgba(255,255,255,0.5); margin: 0 0 32px; font-size: 14px; }

    .form-card {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px; padding: 32px;
    }
    form { display: flex; flex-direction: column; gap: 16px; }
    mat-form-field { width: 100%; }

    .upload-section { }
    .upload-section h3 { color: white; font-size: 15px; font-weight: 600; margin: 0 0 4px; }
    .upload-section > p { color: rgba(255,255,255,0.4); font-size: 13px; margin: 0 0 12px; }

    .upload-zone {
      border: 2px dashed rgba(255,255,255,0.15); border-radius: 12px;
      padding: 32px; text-align: center; cursor: pointer; transition: all 0.2s;
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .upload-zone:hover, .upload-zone.drag-over {
      border-color: #8b5cf6; background: rgba(139,92,246,0.05);
    }
    .upload-zone.has-file { border-color: #10b981; background: rgba(16,185,129,0.05); }
    .upload-zone mat-icon { color: rgba(255,255,255,0.3); font-size: 36px; width: 36px; height: 36px; }
    .upload-zone span { color: rgba(255,255,255,0.6); font-size: 14px; }
    .upload-zone small { color: rgba(255,255,255,0.3); font-size: 12px; }
    .file-info { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .file-ok { color: #10b981 !important; font-size: 36px !important; width: 36px !important; height: 36px !important; }
    .file-info span { color: white; font-size: 14px; font-weight: 500; }
    .file-info small { color: rgba(255,255,255,0.4); }

    .field-error { color: #f87171; font-size: 12px; margin-top: 4px; }
    .error-banner {
      background: rgba(239,68,68,0.15); border: 1px solid rgba(239,68,68,0.4);
      color: #fca5a5; padding: 12px 16px; border-radius: 8px; font-size: 14px;
    }
    .success-banner {
      background: rgba(16,185,129,0.15); border: 1px solid rgba(16,185,129,0.4);
      color: #6ee7b7; padding: 12px 16px; border-radius: 8px; font-size: 14px;
    }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 8px; }
    .form-actions button[mat-stroked-button] { color: rgba(255,255,255,0.6); border-color: rgba(255,255,255,0.2); }
    .submit-btn {
      background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
      color: white !important; font-weight: 600;
      display: flex; align-items: center; gap: 4px;
    }
    ::ng-deep .mat-mdc-input-element { color: white !important; }
    ::ng-deep .mat-mdc-form-field-label { color: rgba(255,255,255,0.5) !important; }
    ::ng-deep .mdc-notched-outline__leading,
    ::ng-deep .mdc-notched-outline__notch,
    ::ng-deep .mdc-notched-outline__trailing { border-color: rgba(255,255,255,0.2) !important; }
    ::ng-deep .mat-mdc-select-value { color: white !important; }
  `]
})
export class CreateBotComponent {
  form = this.fb.group({
    botName: ['', [Validators.required, Validators.minLength(2)]],
    projectId: ['', [Validators.required]],
    languageCode: ['en', [Validators.required]]
  });

  selectedFile: File | null = null;
  fileError = '';
  loading = false;
  errorMsg = '';
  successMsg = '';
  isDragging = false;

  constructor(private fb: FormBuilder, private botService: BotService, private router: Router) {}

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.validateAndSetFile(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    const file = event.dataTransfer?.files[0];
    if (file) this.validateAndSetFile(file);
  }

  private validateAndSetFile(file: File) {
    this.fileError = '';
    if (!file.name.endsWith('.json')) {
      this.fileError = 'Only JSON files are accepted.';
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      this.fileError = 'File exceeds maximum size of 1MB.';
      return;
    }
    this.selectedFile = file;
  }

  submit() {
    if (this.form.invalid || !this.selectedFile) return;
    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';

    this.botService.createBot(this.form.value as any, this.selectedFile).subscribe({
      next: (bot) => {
        this.successMsg = `Bot "${bot.botName}" created successfully!`;
        setTimeout(() => this.router.navigate(['/chat', bot.id]), 1200);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Failed to create bot.';
        this.loading = false;
      }
    });
  }
}
