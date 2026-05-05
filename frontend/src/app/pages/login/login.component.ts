import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-card">
        <div class="login-logo">
          <div class="logo-icon"><i class="bi bi-heart-pulse-fill"></i></div>
          <div class="logo-text">MediRDV</div>
          <div class="logo-sub">Gestion médicale</div>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <div *ngIf="error" class="login-error">
            <i class="bi bi-exclamation-circle-fill me-2"></i>{{ error }}
          </div>

          <div class="mb-3">
            <label class="form-label fw-600 small">Nom d'utilisateur</label>
            <div class="input-with-icon">
              <i class="bi bi-person icon"></i>
              <input formControlName="username" class="form-control"
                     placeholder="admin"
                     [class.is-invalid]="isInvalid('username')">
            </div>
            <div class="invalid-feedback">Champ requis</div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-600 small">Mot de passe</label>
            <div class="input-with-icon">
              <i class="bi bi-lock icon"></i>
              <input [type]="showPwd ? 'text' : 'password'" formControlName="password"
                     class="form-control" placeholder="••••••••"
                     [class.is-invalid]="isInvalid('password')">
              <button type="button" class="pwd-toggle" (click)="showPwd = !showPwd" tabindex="-1">
                <i class="bi" [ngClass]="showPwd ? 'bi-eye-slash' : 'bi-eye'"></i>
              </button>
            </div>
            <div class="invalid-feedback">Champ requis</div>
          </div>

          <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
            <i *ngIf="!loading" class="bi bi-box-arrow-in-right me-2"></i>
            Se connecter
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      padding: 1rem;
    }
    .login-card {
      background: #fff;
      border-radius: 16px;
      padding: 2.5rem 2rem;
      width: 100%;
      max-width: 380px;
      box-shadow: 0 25px 50px rgba(0,0,0,.4);
    }
    .login-logo {
      text-align: center;
      margin-bottom: 2rem;
    }
    .logo-icon {
      width: 56px; height: 56px;
      background: linear-gradient(135deg, #0ea5e9, #06b6d4);
      border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.4rem; color: #fff;
      margin: 0 auto .75rem;
    }
    .logo-text { font-size: 1.4rem; font-weight: 700; color: #0f172a; }
    .logo-sub { font-size: .75rem; color: #94a3b8; }
    .login-error {
      background: #fef2f2; border: 1px solid #fecaca;
      color: #dc2626; border-radius: 8px;
      padding: .6rem .9rem; font-size: .85rem; margin-bottom: 1rem;
    }
    .input-with-icon { position: relative; }
    .input-with-icon .icon {
      position: absolute; left: .75rem; top: 50%; transform: translateY(-50%);
      color: #94a3b8; pointer-events: none; z-index: 1;
    }
    .input-with-icon .form-control { padding-left: 2.2rem; }
    .pwd-toggle {
      position: absolute; right: .75rem; top: 50%; transform: translateY(-50%);
      background: none; border: none; color: #94a3b8; cursor: pointer; padding: 0;
    }
    .pwd-toggle:hover { color: #0ea5e9; }
  `]
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  error = '';
  showPwd = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
    if (this.auth.isLoggedIn()) this.router.navigate(['/dashboard']);
  }

  isInvalid(field: string) {
    const c = this.form.get(field);
    return c?.invalid && c?.touched;
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.error = '';
    const { username, password } = this.form.value;
    this.auth.login(username, password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: e => { this.error = e.error?.message || 'Erreur de connexion'; this.loading = false; }
    });
  }
}
