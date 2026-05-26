import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <div class="footer-logo">S</div>
          <div>
            <div class="footer-name">Sana Alaoui</div>
            <div class="footer-title">Développeuse Full-Stack · Angular & Node.js</div>
          </div>
        </div>
        <nav class="footer-links">
          <a routerLink="/projets">Projets</a>
          <a routerLink="/competences">Compétences</a>
          <a routerLink="/contact">Contact</a>
          <a routerLink="/admin">Admin</a>
        </nav>
        <div class="footer-copy">© {{ year }} DevFolio · Casablanca, Maroc</div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--nav-bg);
      border-top: 1px solid var(--nav-border);
      margin-top: auto;
    }
    .footer-inner {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 20px; padding-top: 28px; padding-bottom: 28px;
      max-width: 1200px; margin: 0 auto; padding-inline: 2rem;
    }
    .footer-brand { display: flex; align-items: center; gap: 12px; }
    .footer-logo {
      width: 40px; height: 40px; border-radius: 50%;
      background: var(--accent); display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-weight: 800; color: white; font-size: 16px;
    }
    .footer-name { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--nav-text); font-size: 15px; }
    .footer-title { color: rgba(244,241,236,0.4); font-size: 12px; margin-top: 2px; }
    .footer-links { display: flex; gap: 24px; flex-wrap: wrap; }
    .footer-links a { color: rgba(244,241,236,0.5); font-size: 14px; transition: color 0.2s; }
    .footer-links a:hover { color: var(--nav-text); }
    .footer-copy { color: rgba(244,241,236,0.3); font-size: 12px; }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}
