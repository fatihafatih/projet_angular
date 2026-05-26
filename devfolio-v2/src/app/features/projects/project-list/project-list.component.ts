import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../core/services/data.service';
import { Project } from '../../../core/models/index';
import { NavbarComponent } from '../../../layout/navbar/navbar.component';
import { FooterComponent } from '../../../layout/footer/footer.component';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [FormsModule, NavbarComponent, FooterComponent, ProjectCardComponent],
  template: `
    <app-navbar />
    <main class="page-enter">
      <div class="container section">
        <div class="page-header">
          <div class="section-heading">
            <span class="section-tag">Portfolio</span>
            <h1 class="section-title">Tous les projets</h1>
            <p class="section-subtitle">{{ filtered.length }} projet{{ filtered.length > 1 ? 's' : '' }} — Angular, React, Node.js et plus.</p>
          </div>
          <div class="controls">
            <div class="search-wrap">
              <span class="search-icon">🔍</span>
              <input type="text" placeholder="Rechercher..." [(ngModel)]="query" (ngModelChange)="applyFilters()">
            </div>
          </div>
        </div>

        <!-- Filter bar -->
        <div class="filter-bar" style="margin-bottom: 40px;">
          @for (tech of techs; track tech) {
            <button class="filter-btn" [class.active]="activeTech===tech" (click)="setTech(tech)">{{ tech }}</button>
          }
        </div>

        @if (filtered.length > 0) {
          <div class="projects-grid stagger">
            @for (p of filtered; track p.id) {
              <app-project-card [project]="p" />
            }
          </div>
        } @else {
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <div class="empty-title">Aucun projet trouvé</div>
            <div class="empty-desc">Essayez un autre filtre ou terme de recherche</div>
          </div>
        }
      </div>
    </main>
    <app-footer />
  `,
  styles: [`
    .page-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-bottom: 32px; }
    .controls { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
    .search-wrap { position: relative; }
    .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 14px; pointer-events: none; }
    input { padding-left: 40px !important; width: 240px; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
  `]
})
export class ProjectListComponent implements OnInit {
  all: Project[] = [];
  filtered: Project[] = [];
  techs = ['Tous', 'Angular', 'React', 'Node.js', 'TypeScript'];
  activeTech = 'Tous';
  query = '';

  constructor(private data: DataService) {}

  ngOnInit(): void {
    this.all = this.data.projects.filter(p => p.status === 'Publié');
    this.filtered = [...this.all];
  }

  setTech(tech: string): void {
    this.activeTech = tech;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.all];
    if (this.activeTech !== 'Tous') {
      result = result.filter(p => p.techs.some(t => t.toLowerCase().includes(this.activeTech.toLowerCase())));
    }
    if (this.query.trim()) {
      const q = this.query.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.techs.join(' ').toLowerCase().includes(q));
    }
    this.filtered = result;
  }
}
