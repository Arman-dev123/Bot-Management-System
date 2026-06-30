import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';

function passwordMatchValidator(group: AbstractControl) {
  const pass = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return pass === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatInputModule, MatButtonModule,
    MatProgressSpinnerModule, MatIconModule
  ],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo"><mat-icon>smart_toy</mat-icon></div>
          <h1>Create account</h1>
          <p>Join the AI Bot Platform</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <mat-form-field appearance="outline">
            <mat-label>Full Name</mat-label>
            <input matInput formControlName="name" placeholder="Your name">
            <mat-icon matSuffix>person</mat-icon>
            @if (form.get('name')?.invalid && form.get('name')?.touched) {
              <mat-error>Name must be at least 2 characters</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" formControlName="email" placeholder="you@example.com">
            <mat-icon matSuffix>email</mat-icon>
            @if (form.get('email')?.invalid && form.get('email')?.touched) {
              <mat-error>Valid email required</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput [type]="showPass ? 'text' : 'password'" formControlName="password">
            <mat-icon matSuffix style="cursor:pointer" (click)="showPass = !showPass">
              {{ showPass ? 'visibility_off' : 'visibility' }}
            </mat-icon>
            @if (form.get('password')?.invalid && form.get('password')?.touched) {
              <mat-error>Password must be at least 8 characters</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Confirm Password</mat-label>
            <input matInput [type]="showPass ? 'text' : 'password'" formControlName="confirmPassword">
            <mat-icon matSuffix>lock</mat-icon>
            @if (form.errors?.['passwordMismatch'] && form.get('confirmPassword')?.touched) {
              <mat-error>Passwords do not match</mat-error>
            }
          </mat-form-field>

          @if (errorMsg) {
            <div class="error-banner">{{ errorMsg }}</div>
          }

          <button mat-raised-button type="submit"
                  [disabled]="loading || form.invalid" class="submit-btn">
            @if (loading) { <mat-spinner diameter="20"></mat-spinner> }
            @else { Create Account }
          </button>
        </form>

        <p class="auth-link">Already have an account? <a routerLink="/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0d1117 100%);
      padding: 24px;
    }
    .auth-card {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px; padding: 48px 40px; width: 100%; max-width: 420px;
      backdrop-filter: blur(20px); box-shadow: 0 25px 50px rgba(0,0,0,0.5);
    }
    .auth-header { text-align: center; margin-bottom: 32px; }
    .logo {
      width: 60px; height: 60px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border-radius: 16px; display: flex; align-items: center; justify-content: center;
      margin: 0 auto 16px;
    }
    .logo mat-icon { color: white; font-size: 32px; width: 32px; height: 32px; }
    h1 { color: white; font-size: 24px; margin: 0 0 8px; font-weight: 600; }
    p { color: rgba(255,255,255,0.5); margin: 0; font-size: 14px; }
    form { display: flex; flex-direction: column; gap: 8px; }
    mat-form-field { width: 100%; }
    .error-banner {
      background: rgba(239,68,68,0.15); border: 1px solid rgba(239,68,68,0.4);
      color: #fca5a5; padding: 12px 16px; border-radius: 8px; font-size: 14px;
    }
    .submit-btn {
      width: 100%; height: 48px; margin-top: 8px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
      font-size: 15px; font-weight: 600; letter-spacing: 0.5px;
      display: flex; align-items: center; justify-content: center;
    }
    .auth-link { text-align: center; color: rgba(255,255,255,0.5); margin-top: 24px; font-size: 14px; }
    .auth-link a { color: #8b5cf6; text-decoration: none; font-weight: 500; }
    ::ng-deep .mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline__leading,
    ::ng-deep .mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline__notch,
    ::ng-deep .mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline__trailing {
      border-color: rgba(255,255,255,0.2) !important;
    }
    ::ng-deep .mat-mdc-input-element { color: white !important; }
    ::ng-deep .mat-mdc-form-field-label { color: rgba(255,255,255,0.5) !important; }
    ::ng-deep .mat-icon { color: rgba(255,255,255,0.4); }
  `]
})
export class RegisterComponent {
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: passwordMatchValidator });

  loading = false;
  errorMsg = '';
  showPass = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    this.auth.register(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.errorMsg = err.error?.message || 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
