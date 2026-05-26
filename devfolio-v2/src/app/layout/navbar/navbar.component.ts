import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  template: `
    <nav class="navbar">
      <div class="nav-inner container">
        <a routerLink="/accueil" class="nav-brand">
          <div class="nav-avatar">S</div>
          <span class="nav-logo">sana.dev</span>
        </a>
        <div class="nav-links">
          <a routerLink="/accueil" routerLinkActive="active" class="nav-link">Accueil</a>
          <a routerLink="/projets" routerLinkActive="active" class="nav-link">Projets</a>
          <a routerLink="/competences" routerLinkActive="active" class="nav-link">Compétences</a>
          <a routerLink="/contact" routerLinkActive="active" class="nav-link">Contact</a>
          <button class="theme-toggle" (click)="theme.toggle()" [title]="(theme.isDark$ | async) ? 'Mode clair' : 'Mode sombre'">
            {{ (theme.isDark$ | async) ? '☀' : '☾' }}
          </button>
        </div>
        <!-- Mobile menu toggle -->
        <button class="menu-btn" (click)="menuOpen = !menuOpen" aria-label="Menu">
          <span [style.transform]="menuOpen ? 'rotate(45deg) translate(5px,5px)' : ''"></span>
          <span [style.opacity]="menuOpen ? '0' : '1'"></span>
          <span [style.transform]="menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : ''"></span>
        </button>
      </div>
      <!-- Mobile nav -->
      @if (menuOpen) {
        <div class="mobile-nav">
          <a routerLink="/accueil" class="mobile-link" (click)="menuOpen=false">Accueil</a>
          <a routerLink="/projets" class="mobile-link" (click)="menuOpen=false">Projets</a>
          <a routerLink="/competences" class="mobile-link" (click)="menuOpen=false">Compétences</a>
          <a routerLink="/contact" class="mobile-link" (click)="menuOpen=false">Contact</a>
        </div>
      }
    </nav>
  `,
  styles: [`
    .navbar {
      background: var(--nav-bg);
      position: sticky; top: 0; z-index: 100;
      border-bottom: 1px solid var(--nav-border);
    }
    .nav-inner {
      display: flex; align-items: center; justify-content: space-between;
      height: 64px; max-width: 1200px; margin: 0 auto; padding: 0 2rem;
    }
    .nav-brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
    .nav-avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: var(--accent); display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-weight: 800; color: white; font-size: 13px;
    }
    .nav-logo { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--nav-text); font-size: 17px; letter-spacing: -0.5px; }
    .nav-links { display: flex; align-items: center; gap: 4px; }
    .nav-link {
      color: rgba(244,241,236,0.55); text-decoration: none; padding: 8px 13px;
      border-radius: 8px; font-size: 14px; font-weight: 500;
      transition: color 0.2s, background 0.2s;
    }
    .nav-link:hover { color: var(--nav-text); background: rgba(255,255,255,0.07); }
    .nav-link.active { color: var(--accent2); }
    .theme-toggle {
      width: 34px; height: 34px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: var(--nav-text); cursor: pointer; font-size: 15px;
      display: flex; align-items: center; justify-content: center;
      margin-left: 6px; transition: all 0.2s;
    }
    .theme-toggle:hover { background: rgba(255,255,255,0.14); transform: rotate(20deg); }
    .menu-btn {
      display: none; flex-direction: column; gap: 5px;
      background: none; border: none; padding: 6px; cursor: pointer;
    }
    .menu-btn span {
      display: block; width: 22px; height: 2px;
      background: var(--nav-text); border-radius: 2px;
      transition: all 0.3s;
    }
    .mobile-nav {
      background: var(--nav-bg); border-top: 1px solid var(--nav-border);
      padding: 12px 2rem 20px; display: flex; flex-direction: column; gap: 4px;
    }
    .mobile-link {
      color: rgba(244,241,236,0.6); padding: 10px 12px; border-radius: 8px;
      font-size: 15px; font-weight: 500; transition: all 0.2s;
    }
    .mobile-link:hover { color: var(--nav-text); background: rgba(255,255,255,0.07); }
    @media (max-width: 640px) {
      .nav-links { display: none; }
      .menu-btn { display: flex; }
    }
  `]
})
export class NavbarComponent {
  menuOpen = false;
  constructor(public theme: ThemeService) {}
}
