import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { ThemeService } from '../../../core/services/theme.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe],
  template: `
    <div class="admin-root">
      <!-- SIDEBAR -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="sidebar-avatar">S</div>
          <div>
            <div class="sidebar-name">Admin</div>
            <div class="sidebar-role">sana.dev</div>
          </div>
        </div>

        <nav class="sidebar-nav">
          @for (item of navItems; track item.route) {
            <a [routerLink]="item.route" routerLinkActive="active" class="nav-item">
              <span class="nav-icon">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
              @if (item.badge && unreadCount > 0) {
                <span class="nav-badge">{{ unreadCount }}</span>
              }
            </a>
          }
        </nav>

        <div class="sidebar-footer">
          <a routerLink="/accueil" class="nav-item nav-item-ghost">
            <span class="nav-icon">↗</span>
            <span>Voir le portfolio</span>
          </a>
          <button class="nav-item nav-item-ghost logout-btn" (click)="auth.logout()">
            <span class="nav-icon">⟵</span>
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <!-- MAIN -->
      <div class="admin-main">
        <header class="admin-topbar">
          <div class="topbar-left">
            <a routerLink="/accueil" class="brand">
              <div class="brand-dot"></div>
              <span>DevFolio</span>
            </a>
          </div>
          <div class="topbar-right">
            <button class="theme-btn" (click)="theme.toggle()">
              {{ (theme.isDark$ | async) ? '☀' : '☾' }}
            </button>
          </div>
        </header>
        <div class="admin-content page-enter">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-root { display: flex; min-height: 100vh; }
    /* SIDEBAR */
    .sidebar {
      width: 248px; flex-shrink: 0;
      background: var(--nav-bg);
      display: flex; flex-direction: column;
      position: sticky; top: 0; height: 100vh;
      border-right: 1px solid var(--nav-border);
      overflow-y: auto;
    }
    .sidebar-header {
      display: flex; align-items: center; gap: 12px;
      padding: 24px 20px; border-bottom: 1px solid var(--nav-border);
    }
    .sidebar-avatar {
      width: 42px; height: 42px; border-radius: 50%;
      background: var(--accent); display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-weight: 800; color: white; font-size: 17px; flex-shrink: 0;
    }
    .sidebar-name { color: #f0ece4; font-weight: 600; font-size: 14px; }
    .sidebar-role { color: rgba(240,236,228,0.4); font-size: 12px; margin-top: 2px; }
    .sidebar-nav { flex: 1; padding: 12px 12px 0; display: flex; flex-direction: column; gap: 2px; }
    .nav-item {
      display: flex; align-items: center; gap: 10px;
      padding: 11px 14px; border-radius: 10px;
      color: rgba(240,236,228,0.5); font-size: 14px; font-weight: 500;
      transition: all 0.2s; cursor: pointer; text-decoration: none;
      border: none; background: none; width: 100%; text-align: left;
      font-family: 'DM Sans', sans-serif;
    }
    .nav-item:hover { background: rgba(255,255,255,0.07); color: #f0ece4; }
    .nav-item.active { background: var(--accent); color: white; }
    .nav-icon { font-size: 17px; width: 20px; text-align: center; flex-shrink: 0; }
    .nav-badge {
      margin-left: auto; background: var(--danger);
      color: white; border-radius: 50px; padding: 2px 7px;
      font-size: 10px; font-weight: 700; min-width: 20px; text-align: center;
    }
    .sidebar-footer { padding: 12px; border-top: 1px solid var(--nav-border); margin-top: 8px; display: flex; flex-direction: column; gap: 2px; }
    .nav-item-ghost { color: rgba(240,236,228,0.35) !important; font-size: 13px !important; }
    .logout-btn:hover { color: #fca5a5 !important; background: rgba(239,68,68,0.1) !important; }
    /* MAIN */
    .admin-main { flex: 1; display: flex; flex-direction: column; min-width: 0; background: var(--bg); }
    .admin-topbar {
      height: 56px; background: var(--surface); border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 32px; position: sticky; top: 0; z-index: 50;
    }
    .brand { display: flex; align-items: center; gap: 8px; text-decoration: none; }
    .brand-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
    .brand span { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; color: var(--text); }
    .topbar-right { display: flex; align-items: center; gap: 10px; }
    .theme-btn {
      width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid var(--border); background: var(--surface2);
      color: var(--text2); font-size: 15px; cursor: pointer;
      display: flex; align-items: center; justify-content: center; transition: all 0.2s;
    }
    .theme-btn:hover { border-color: var(--accent); color: var(--accent); transform: rotate(20deg); }
    .admin-content { flex: 1; padding: 36px 40px; overflow-y: auto; }
    @media (max-width: 900px) {
      .sidebar { width: 64px; }
      .sidebar-name, .sidebar-role, .nav-item span:last-child, .nav-badge { display: none; }
      .sidebar-header { justify-content: center; padding: 20px 0; }
      .nav-item { justify-content: center; }
      .admin-content { padding: 20px; }
    }
  `]
})
export class AdminLayoutComponent {
  navItems = [
    { route: '/admin/overview', icon: '⊞', label: 'Vue d\'ensemble', badge: false },
    { route: '/admin/projets', icon: '◈', label: 'Projets', badge: false },
    { route: '/admin/competences', icon: '★', label: 'Compétences', badge: false },
    { route: '/admin/messages', icon: '✉', label: 'Messages', badge: true },
    { route: '/admin/parametres', icon: '⚙', label: 'Paramètres', badge: false },
  ];

  get unreadCount(): number { return this.data.unreadCount; }

  constructor(public auth: AuthService, public data: DataService, public theme: ThemeService) {}
}
