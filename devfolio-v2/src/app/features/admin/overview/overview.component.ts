import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div>
      <h1 class="page-title">Bonjour Sana 👋</h1>
      <p class="page-sub">Voici un résumé de votre portfolio — {{ today }}</p>

      <!-- STATS -->
      <div class="stats-grid stagger">
        @for (s of stats; track s.label) {
          <div class="stat-card card">
            <div class="stat-icon">{{ s.icon }}</div>
            <div class="stat-val">{{ s.value }}</div>
            <div class="stat-label">{{ s.label }}</div>
            <a [routerLink]="s.link" class="stat-link">Gérer →</a>
          </div>
        }
      </div>

      <!-- RECENT ACTIVITY -->
      <div class="section-row">
        <div class="section-col">
          <h2 class="sub-title">Activité récente</h2>
          <div class="activity-list">
            @for (a of activities; track a.text) {
              <div class="activity-item card">
                <div class="activity-dot" [style.background]="a.color"></div>
                <span class="activity-text" [innerHTML]="a.text"></span>
                <span class="activity-time">{{ a.time }}</span>
              </div>
            }
          </div>
        </div>

        <div class="section-col">
          <h2 class="sub-title">Projets récents</h2>
          <div class="recent-projects">
            @for (p of recentProjects; track p.id) {
              <div class="recent-row card">
                <div class="recent-icon" [style.background]="p.color">{{ p.initial }}</div>
                <div class="recent-info">
                  <div class="recent-name">{{ p.name }}</div>
                  <div class="recent-techs">{{ p.techs.join(', ') }}</div>
                </div>
                <span class="badge" [class]="getBadge(p.status)">{{ p.status }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-title { font-size: 28px; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 4px; }
    .page-sub { color: var(--text3); font-size: 14px; margin-bottom: 36px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; margin-bottom: 40px; }
    .stat-card { padding: 24px; text-align: left; position: relative; overflow: hidden; }
    .stat-icon { font-size: 28px; margin-bottom: 12px; }
    .stat-val { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 36px; color: var(--accent); line-height: 1; margin-bottom: 4px; }
    .stat-label { font-size: 13px; color: var(--text2); margin-bottom: 16px; }
    .stat-link { font-size: 12px; color: var(--accent); font-weight: 600; text-decoration: none; }
    .section-row { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .sub-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 16px; }
    .activity-list { display: flex; flex-direction: column; gap: 10px; }
    .activity-item { display: flex; align-items: center; gap: 12px; padding: 14px 18px; }
    .activity-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .activity-text { flex: 1; font-size: 13px; }
    .activity-time { font-size: 11px; color: var(--text3); white-space: nowrap; }
    .recent-projects { display: flex; flex-direction: column; gap: 10px; }
    .recent-row { display: flex; align-items: center; gap: 14px; padding: 14px 18px; }
    .recent-icon { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 800; color: white; font-size: 15px; flex-shrink: 0; }
    .recent-info { flex: 1; min-width: 0; }
    .recent-name { font-weight: 600; font-size: 14px; }
    .recent-techs { font-size: 11px; color: var(--text3); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    @media (max-width: 768px) { .section-row { grid-template-columns: 1fr; } }
  `]
})
export class OverviewComponent implements OnInit {
  stats: any[] = [];
  recentProjects: any[] = [];
  today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  activities = [
    { text: 'Nouveau message de <strong>Karim Benali</strong>', time: 'Il y a 2h', color: '#7c3aed' },
    { text: 'Projet <strong>CryptoTrack</strong> ajouté', time: 'Il y a 1j', color: '#10b981' },
    { text: 'Compétence <strong>WebSocket</strong> mise à jour', time: 'Il y a 3j', color: '#f59e0b' },
    { text: 'Projet <strong>EduQuiz</strong> passé en Brouillon', time: 'Il y a 5j', color: '#6b7280' },
    { text: 'Page Contact <strong>consultée</strong> 12 fois', time: 'Il y a 1 sem', color: '#3b82f6' },
  ];

  constructor(private data: DataService) {}

  ngOnInit(): void {
    const projects = this.data.projects;
    const skills = this.data.skills;
    const msgs = this.data.messages;

    this.stats = [
      { icon: '◈', value: projects.length, label: 'Projets au total', link: '/admin/projets' },
      { icon: '✅', value: projects.filter(p => p.status === 'Publié').length, label: 'Projets publiés', link: '/admin/projets' },
      { icon: '★', value: skills.length, label: 'Compétences', link: '/admin/competences' },
      { icon: '✉', value: msgs.filter(m => m.unread).length, label: 'Messages non lus', link: '/admin/messages' },
    ];
    this.recentProjects = projects.slice(0, 5);
  }

  getBadge(status: string): string {
    return status === 'Publié' ? 'badge badge-success' : status === 'Brouillon' ? 'badge badge-warning' : 'badge badge-muted';
  }
}
