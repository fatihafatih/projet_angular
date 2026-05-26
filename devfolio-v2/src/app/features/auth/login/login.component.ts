import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, AsyncPipe],
  template: `
    <div class="login-page">
      <button class="theme-btn" (click)="theme.toggle()">
        {{ (theme.isDark$ | async) ? '☀' : '☾' }}
      </button>
      <div class="login-card">
        <div class="login-header">
          <div class="login-avatar">S</div>
          <h1 class="login-title">Bon retour 👋</h1>
          <p class="login-sub">Accédez à votre espace portfolio</p>
        </div>
        <div class="login-hint">
          Démo — identifiants : <strong>admin</strong> / <strong>1234</strong>
        </div>
        <div class="form-group">
          <label>Identifiant</label>
          <input type="text" [(ngModel)]="username" placeholder="admin" (keyup.enter)="doLogin()" autofocus>
        </div>
        <div class="form-group">
          <label>Mot de passe</label>
          <input [type]="showPass ? 'text' : 'password'" [(ngModel)]="password" placeholder="••••••" (keyup.enter)="doLogin()">
        </div>
        @if (error) {
          <p class="login-error">⚠ Identifiants incorrects</p>
        }
        <button class="btn btn-primary btn-full btn-lg" (click)="doLogin()" [disabled]="loading">
          @if (loading) { <span class="spinner"></span> Connexion… }
          @else { Se connecter → }
        </button>
        <div class="login-divider">
          <span>ou</span>
        </div>
        <a routerLink="/accueil" class="btn btn-secondary btn-full">
          Voir le portfolio public
        </a>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: var(--bg); padding: 2rem; position: relative;
    }
    .theme-btn {
      position: absolute; top: 24px; right: 24px;
      width: 40px; height: 40px; border-radius: 50%;
      border: 1.5px solid var(--border); background: var(--surface);
      color: var(--text2); font-size: 16px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.2s;
    }
    .theme-btn:hover { border-color: var(--accent); color: var(--accent); transform: rotate(20deg); }
    .login-card {
      width: 100%; max-width: 420px;
      background: var(--surface); border-radius: 24px;
      padding: 48px 40px; border: 1px solid var(--border);
      box-shadow: var(--shadow-xl);
      animation: modalIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
    }
    @keyframes modalIn { from { opacity:0; transform: scale(0.92) translateY(20px); } to { opacity:1; transform: none; } }
    .login-header { text-align: center; margin-bottom: 28px; }
    .login-avatar {
      width: 56px; height: 56px; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-weight: 800; color: white; font-size: 22px;
      margin: 0 auto 20px; box-shadow: 0 8px 24px var(--accent-glow);
    }
    .login-title { font-size: 26px; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 6px; }
    .login-sub { color: var(--text2); font-size: 14px; }
    .login-hint {
      background: var(--accent-light); border: 1px solid rgba(124,58,237,0.2);
      border-radius: 10px; padding: 12px 16px;
      font-size: 13px; color: var(--text2); text-align: center;
      margin-bottom: 24px;
    }
    .login-hint strong { color: var(--accent); }
    .login-error {
      font-size: 13px; color: var(--danger);
      background: var(--danger-light); border-radius: 8px;
      padding: 10px 14px; margin-bottom: 16px;
    }
    .login-divider {
      text-align: center; margin: 16px 0;
      position: relative;
    }
    .login-divider::before {
      content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px;
      background: var(--border);
    }
    .login-divider span {
      position: relative; background: var(--surface);
      padding: 0 12px; font-size: 12px; color: var(--text3);
    }
    .spinner {
      width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white; border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 480px) { .login-card { padding: 32px 24px; } }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  error = false;
  loading = false;
  showPass = false;

  constructor(private auth: AuthService, private router: Router, public theme: ThemeService) {}

  doLogin(): void {
    this.error = false;
    this.loading = true;
    setTimeout(() => {
      const ok = this.auth.login(this.username, this.password);
      this.loading = false;
      if (ok) this.router.navigate(['/admin']);
      else this.error = true;
    }, 600);
  }
}
