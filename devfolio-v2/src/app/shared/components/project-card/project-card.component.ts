import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../core/models/index';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="project-card card card-hover slide-up" [routerLink]="['/projets', project.id]">
      <div class="card-thumb" [style.background]="project.color">
        <span class="card-initial">{{ project.initial }}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">{{ project.name }}</h3>
        <p class="card-techs">{{ project.techs.join(' · ') }}</p>
        <span class="card-link">Voir le projet →</span>
      </div>
    </article>
  `,
  styles: [`
    .project-card { cursor: pointer; overflow: hidden; }
    .card-thumb {
      height: 156px; display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
    }
    .card-thumb::after {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%);
    }
    .card-initial {
      font-family: 'Syne', sans-serif; font-weight: 800; font-size: 64px; color: white;
      opacity: 0.9; position: relative; z-index: 1;
      text-shadow: 0 4px 20px rgba(0,0,0,0.2);
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
    }
    .project-card:hover .card-initial { transform: scale(1.08); }
    .card-body { padding: 20px; }
    .card-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 5px; }
    .card-techs { font-size: 12px; color: var(--text3); margin-bottom: 14px; }
    .card-link {
      font-size: 13px; font-weight: 600; color: var(--accent);
      display: inline-flex; align-items: center; gap: 4px;
      transition: gap 0.2s; letter-spacing: 0.01em;
    }
    .project-card:hover .card-link { gap: 8px; }
  `]
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
}
