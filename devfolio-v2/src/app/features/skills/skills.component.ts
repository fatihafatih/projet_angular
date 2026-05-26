import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { Skill } from '../../core/models/index';
import { NavbarComponent } from '../../layout/navbar/navbar.component';
import { FooterComponent } from '../../layout/footer/footer.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <main class="page-enter">
      <div class="container section">
        <div class="section-heading">
          <span class="section-tag">Expertise</span>
          <h1 class="section-title">Compétences techniques</h1>
          <p class="section-subtitle">Mes technologies de prédilection, affinées au fil des projets.</p>
        </div>

        @for (cat of categories; track cat) {
          <div class="cat-section">
            <h3 class="cat-title">{{ cat }}</h3>
            <div class="skills-grid stagger">
              @for (s of byCategory(cat); track s.id) {
                <div class="skill-card card">
                  <div class="skill-header">
                    <span class="skill-icon">{{ s.icon }}</span>
                    <div>
                      <div class="skill-name">{{ s.name }}</div>
                      <div class="skill-cat-label">{{ s.category }}</div>
                    </div>
                    <span class="skill-pct">{{ s.level }}%</span>
                  </div>
                  <div class="skill-bar-wrap">
                    <div class="skill-bar-fill" [style.width.%]="animating ? s.level : 0"></div>
                  </div>
                  <div class="skill-desc">{{ getDesc(s.level) }}</div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </main>
    <app-footer />
  `,
  styles: [`
    .cat-section { margin-bottom: 52px; }
    .cat-title {
      font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px;
      text-transform: uppercase; letter-spacing: 1.5px; color: var(--text3);
      margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border);
    }
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .skill-card { padding: 20px 24px; }
    .skill-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .skill-icon { font-size: 24px; flex-shrink: 0; }
    .skill-name { font-weight: 600; font-size: 15px; }
    .skill-cat-label { font-size: 11px; color: var(--text3); margin-top: 2px; }
    .skill-pct { margin-left: auto; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; color: var(--accent); }
    .skill-bar-wrap { height: 5px; background: var(--border); border-radius: 3px; overflow: hidden; margin-bottom: 10px; }
    .skill-bar-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 3px; transition: width 1.4s cubic-bezier(0.4,0,0.2,1); }
    .skill-desc { font-size: 11px; color: var(--text3); }
  `]
})
export class SkillsComponent implements OnInit, AfterViewInit {
  skills: Skill[] = [];
  categories: string[] = [];
  animating = false;

  constructor(private data: DataService) {}

  ngOnInit(): void {
    this.skills = this.data.skills;
    this.categories = [...new Set(this.skills.map(s => s.category))];
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.animating = true, 200);
  }

  byCategory(cat: string): Skill[] {
    return this.skills.filter(s => s.category === cat);
  }

  getDesc(level: number): string {
    if (level >= 90) return 'Expert · Utilisé quotidiennement en production';
    if (level >= 75) return 'Avancé · Maîtrise des patterns complexes';
    if (level >= 60) return 'Intermédiaire · Projets personnels et professionnels';
    return 'Débutant · En cours d\'apprentissage';
  }
}
