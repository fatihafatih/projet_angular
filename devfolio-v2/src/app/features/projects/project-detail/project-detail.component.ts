import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { ToastService } from '../../../core/services/toast.service';
import { Project } from '../../../core/models/index';
import { NavbarComponent } from '../../../layout/navbar/navbar.component';
import { FooterComponent } from '../../../layout/footer/footer.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    @if (project) {
      <main class="page-enter">
        <!-- Hero banner -->
        <div class="detail-banner" [style.background]="project.color">
          <div class="banner-initial">{{ project.initial }}</div>
          <div class="banner-overlay"></div>
        </div>

        <div class="container">
          <div class="detail-layout">
            <div class="detail-main">
              <a routerLink="/projets" class="back-link">← Retour aux projets</a>
              <h1 class="detail-title">{{ project.name }}</h1>
              <p class="detail-lead">{{ project.description }}</p>
              <div class="detail-tags">
                @for (t of project.techs; track t) {
                  <span class="tech-tag">{{ t }}</span>
                }
              </div>
              <hr class="divider">
              <div class="detail-body">
                <p>{{ project.longDescription || project.description }}</p>
              </div>
              <div class="detail-actions">
                <button class="btn btn-dark" (click)="openGithub()">⬡ Voir sur GitHub</button>
                @if (project.liveUrl) {
                  <button class="btn btn-primary" (click)="openLive()">↗ Voir en ligne</button>
                }
              </div>
            </div>

            <aside class="detail-sidebar">
              <div class="card sidebar-card">
                <h3 class="sidebar-heading">Informations</h3>
                <div class="info-row"><span class="info-label">Type</span><span class="info-val">{{ project.type }}</span></div>
                <div class="info-row"><span class="info-label">Année</span><span class="info-val">{{ project.year }}</span></div>
                <div class="info-row"><span class="info-label">Date</span><span class="info-val">{{ project.date }}</span></div>
                <div class="info-row">
                  <span class="info-label">Statut</span>
                  <span class="badge" [class]="getBadgeClass(project.status)">{{ project.status }}</span>
                </div>
              </div>
              <div class="card sidebar-card">
                <h3 class="sidebar-heading">Stack technique</h3>
                <div class="tech-list">
                  @for (t of project.techs; track t) {
                    <div class="tech-item">
                      <span class="tech-dot"></span>{{ t }}
                    </div>
                  }
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    } @else {
      <div class="not-found">
        <h2>Projet introuvable</h2>
        <a routerLink="/projets" class="btn btn-primary">Retour aux projets</a>
      </div>
    }
    <app-footer />
  `,
  styles: [`
    .detail-banner {
      height: 300px; position: relative;
      display: flex; align-items: center; justify-content: center;
    }
    .banner-initial {
      font-family: 'Syne', sans-serif; font-weight: 800; font-size: 120px;
      color: white; opacity: 0.9; position: relative; z-index: 1;
      text-shadow: 0 8px 32px rgba(0,0,0,0.2);
    }
    .banner-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%); }
    .detail-layout { display: grid; grid-template-columns: 1fr 300px; gap: 60px; padding: 56px 0; }
    .back-link { display: inline-flex; align-items: center; gap: 6px; color: var(--text2); font-size: 14px; margin-bottom: 24px; transition: color 0.2s; }
    .back-link:hover { color: var(--accent); }
    .detail-title { font-size: 48px; font-weight: 800; letter-spacing: -0.05em; margin-bottom: 16px; }
    .detail-lead { font-size: 18px; color: var(--text2); line-height: 1.7; margin-bottom: 24px; font-weight: 300; }
    .detail-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
    .detail-body { font-size: 16px; line-height: 1.9; color: var(--text2); margin-bottom: 40px; }
    .detail-actions { display: flex; gap: 12px; }
    .sidebar-card { padding: 24px; margin-bottom: 20px; }
    .sidebar-heading { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; margin-bottom: 18px; }
    .info-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
    .info-row:last-child { border-bottom: none; }
    .info-label { color: var(--text3); }
    .info-val { font-weight: 500; }
    .tech-list { display: flex; flex-direction: column; gap: 10px; }
    .tech-item { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; }
    .tech-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
    .not-found { text-align: center; padding: 120px 2rem; }
    .not-found h2 { margin-bottom: 24px; }
    @media (max-width: 768px) {
      .detail-layout { grid-template-columns: 1fr; }
      .detail-title { font-size: 36px; }
      .banner-initial { font-size: 80px; }
    }
  `]
})
export class ProjectDetailComponent implements OnInit {
  project: Project | undefined;

  constructor(private route: ActivatedRoute, private data: DataService, private toast: ToastService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.project = this.data.getProjectById(id);
  }

  getBadgeClass(status: string): string {
    return status === 'Publié' ? 'badge badge-success' : status === 'Brouillon' ? 'badge badge-warning' : 'badge badge-muted';
  }

  openGithub(): void { this.toast.info('Redirection vers GitHub simulée'); }
  openLive(): void { this.toast.info('Redirection vers la démo simulée'); }
}
