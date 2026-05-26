import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { Project, Skill } from '../../core/models/index';
import { NavbarComponent } from '../../layout/navbar/navbar.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent, ProjectCardComponent],
  template: `
    <app-navbar />
    <main class="page-enter">

      <!-- HERO -->
      <section class="hero container">
        <div class="hero-left">
          <p class="hero-tag">✦ Disponible pour de nouveaux projets</p>
          <h1 class="hero-name">
            <span class="hero-name-line">Sana</span>
            <span class="hero-name-line accent">Alaoui</span>
          </h1>
          <p class="hero-subtitle">
            Développeuse Full-Stack
            <span class="sep">·</span>
            Angular & Node.js
            <span class="sep">·</span>
            Casablanca
          </p>
          <div class="hero-btns">
            <a routerLink="/contact" class="btn btn-primary btn-lg">✉ Me contacter</a>
            <a routerLink="/projets" class="btn btn-secondary btn-lg">Voir les projets →</a>
            <a href="cv-sana-alaoui.pdf" download="CV-Sana-Alaoui.pdf" class="btn btn-cv-hero btn-lg">⬇ Télécharger CV</a>
          </div>
          <div class="hero-stats">
            <div class="stat"><span class="stat-n">{{ projectCount }}+</span><span class="stat-l">Projets</span></div>
            <div class="stat-sep"></div>
            <div class="stat"><span class="stat-n">{{ skillCount }}+</span><span class="stat-l">Technologies</span></div>
            <div class="stat-sep"></div>
            <div class="stat"><span class="stat-n">3+</span><span class="stat-l">Années d'exp.</span></div>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-avatar-wrap">
            <div class="hero-avatar">S</div>
            <div class="hero-ring"></div>
            <div class="hero-dot-1"></div>
            <div class="hero-dot-2"></div>
          </div>
        </div>
      </section>

      <!-- FEATURED PROJECTS -->
      <section class="section container">
        <div class="section-top">
          <div class="section-heading">
            <span class="section-tag">Portfolio</span>
            <h2 class="section-title">Projets récents</h2>
            <p class="section-subtitle">Des applications Angular, Node.js et Full-Stack réalisées avec soin.</p>
          </div>
          <div class="filter-bar">
            <button class="filter-btn" [class.active]="activeTech==='all'" (click)="setFilter('all')">Tous</button>
            <button class="filter-btn" [class.active]="activeTech==='Angular'" (click)="setFilter('Angular')">Angular</button>
            <button class="filter-btn" [class.active]="activeTech==='React'" (click)="setFilter('React')">React</button>
            <button class="filter-btn" [class.active]="activeTech==='Node'" (click)="setFilter('Node.js')">Node.js</button>
          </div>
        </div>
        <div class="projects-grid stagger">
          @for (p of visibleProjects; track p.id) {
            <app-project-card [project]="p" />
          }
        </div>
        <div class="section-cta">
          <a routerLink="/projets" class="btn btn-outline">Tous les projets →</a>
        </div>
      </section>

      <!-- SKILLS SNAPSHOT -->
      <section class="skills-section">
        <div class="container">
          <div class="section-heading" style="margin-bottom:36px">
            <span class="section-tag">Expertise</span>
            <h2 class="section-title">Stack technique</h2>
          </div>
          <div class="skills-strip stagger">
            @for (s of topSkills; track s.id) {
              <div class="skill-pill">
                <span class="skill-pill-icon">{{ s.icon }}</span>
                <span>{{ s.name }}</span>
                <span class="skill-pill-level">{{ s.level }}%</span>
              </div>
            }
          </div>
          <div class="skills-cta">
            <a routerLink="/competences" class="btn btn-outline btn-sm">Voir toutes les compétences →</a>
          </div>
        </div>
      </section>

      <!-- CTA BAND -->
      <section class="cta-band container">
        <div class="cta-inner">
          <div>
            <h2 class="cta-title">Un projet en tête ?</h2>
            <p class="cta-sub">Parlons de votre idée et construisons quelque chose d'extraordinaire.</p>
          </div>
          <a routerLink="/contact" class="btn btn-primary btn-lg">Démarrons ensemble →</a>
        </div>
      </section>

    </main>
    <app-footer />
  `,
  styles: [`
    /* HERO */
    .hero {
      display: grid; grid-template-columns: 1fr auto;
      align-items: center; gap: 80px;
      padding-top: 80px; padding-bottom: 60px;
    }
    .hero-tag {
      font-size: 12px; font-weight: 600; letter-spacing: 1.5px;
      text-transform: uppercase; color: var(--accent); margin-bottom: 20px;
      display: flex; align-items: center; gap: 8px;
    }
    .hero-name { font-size: clamp(52px, 8vw, 88px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.92; margin-bottom: 20px; }
    .hero-name-line { display: block; }
    .hero-name-line.accent { color: var(--accent); }
    .hero-subtitle { font-size: 16px; color: var(--text2); font-weight: 300; margin-bottom: 36px; }
    .sep { color: var(--text3); margin: 0 10px; }
    .hero-btns { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 48px; }
    .btn-cv-hero {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent;
      color: var(--text);
      border: 1.5px solid var(--border);
      font-weight: 600; font-size: 15px;
      border-radius: var(--radius);
      padding: 0 28px; height: 52px;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-cv-hero:hover {
      border-color: var(--accent);
      color: var(--accent);
      transform: translateY(-2px);
      box-shadow: 0 4px 14px rgba(124,58,237,0.2);
    }
    .hero-stats { display: flex; align-items: center; gap: 20px; }
    .stat { display: flex; flex-direction: column; gap: 2px; }
    .stat-n { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 24px; color: var(--text); }
    .stat-l { font-size: 12px; color: var(--text3); }
    .stat-sep { width: 1px; height: 32px; background: var(--border); }
    /* Avatar */
    .hero-right { flex-shrink: 0; }
    .hero-avatar-wrap { position: relative; width: 200px; height: 200px; }
    .hero-avatar {
      width: 180px; height: 180px; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-weight: 800; font-size: 72px; color: white;
      position: absolute; top: 10px; left: 10px;
      box-shadow: 0 16px 48px var(--accent-glow);
    }
    .hero-ring {
      position: absolute; inset: 0; border-radius: 50%;
      border: 2px solid var(--accent); opacity: 0.3;
      animation: pulse 3s ease-in-out infinite;
    }
    @keyframes pulse { 0%,100% { transform: scale(1); opacity:0.3; } 50% { transform: scale(1.06); opacity:0.15; } }
    .hero-dot-1, .hero-dot-2 {
      position: absolute; border-radius: 50%;
      background: var(--accent-warm);
    }
    .hero-dot-1 { width: 14px; height: 14px; top: 4px; right: 4px; animation: float 4s ease-in-out infinite; }
    .hero-dot-2 { width: 8px; height: 8px; bottom: 12px; left: 0; background: var(--accent2); animation: float 3s ease-in-out infinite reverse; }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    /* Projects grid */
    .section-top { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 20px; margin-bottom: 36px; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
    .section-cta { text-align: center; margin-top: 40px; }
    /* Skills strip */
    .skills-section { background: var(--surface2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 60px 0; }
    .skills-strip { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 28px; }
    .skill-pill {
      display: flex; align-items: center; gap: 8px;
      padding: 9px 16px; background: var(--surface);
      border: 1px solid var(--border); border-radius: var(--radius-full);
      font-size: 13px; font-weight: 500; transition: all 0.2s;
    }
    .skill-pill:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
    .skill-pill-icon { font-size: 16px; }
    .skill-pill-level { color: var(--text3); font-size: 11px; margin-left: 4px; }
    .skills-cta { text-align: center; }
    /* CTA band */
    .cta-band { padding: 60px 0; }
    .cta-inner {
      background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
      border-radius: var(--radius-lg); padding: 52px 56px;
      display: flex; align-items: center; justify-content: space-between;
      gap: 32px; flex-wrap: wrap;
      box-shadow: 0 16px 48px var(--accent-glow);
    }
    .cta-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 28px; color: white; margin-bottom: 8px; }
    .cta-sub { color: rgba(255,255,255,0.7); font-size: 15px; }
    .cta-inner .btn { background: white; color: var(--accent); font-weight: 700; flex-shrink: 0; }
    .cta-inner .btn:hover { background: rgba(255,255,255,0.9); transform: translateY(-2px); }
    @media (max-width: 768px) {
      .hero { grid-template-columns: 1fr; gap: 40px; padding-top: 48px; }
      .hero-right { display: none; }
      .cta-inner { padding: 36px 28px; flex-direction: column; text-align: center; }
    }
  `]
})
export class HomeComponent implements OnInit {
  visibleProjects: Project[] = [];
  topSkills: Skill[] = [];
  activeTech = 'all';
  projectCount = 0;
  skillCount = 0;

  constructor(private data: DataService) {}

  ngOnInit(): void {
    this.projectCount = this.data.projects.filter(p => p.status === 'Publié').length;
    this.skillCount = this.data.skills.length;
    this.topSkills = this.data.skills.slice(0, 10);
    this.setFilter('all');
  }

  setFilter(tech: string): void {
    this.activeTech = tech;
    const all = this.data.projects.filter(p => p.status === 'Publié');
    this.visibleProjects = tech === 'all'
      ? all.slice(0, 6)
      : all.filter(p => p.techs.some(t => t.toLowerCase().includes(tech.toLowerCase()))).slice(0, 6);
  }
}
