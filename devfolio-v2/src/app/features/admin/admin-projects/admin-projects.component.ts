import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DataService } from '../../../core/services/data.service';
import { ToastService } from '../../../core/services/toast.service';
import { Project } from '../../../core/models/index';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div>
      <!-- HEADER -->
      <div class="panel-header">
        <div>
          <h1 class="page-title">Gestion des projets</h1>
          <p class="page-sub">{{ filtered.length }} projet{{ filtered.length>1?'s':'' }} · {{ publishedCount }} visible{{ publishedCount>1?'s':'' }} en ligne</p>
        </div>
        <button class="btn btn-primary" (click)="openAdd()">+ Nouveau projet</button>
      </div>

      <!-- TOOLBAR -->
      <div class="toolbar">
        <div class="search-wrap">
          <span class="si">🔍</span>
          <input type="text" placeholder="Rechercher un projet..." [(ngModel)]="query" (ngModelChange)="applyFilters()">
        </div>
        <select [(ngModel)]="sortKey" (ngModelChange)="applyFilters()" class="sort-select">
          <option value="">Trier ▾</option>
          <option value="name">Nom A→Z</option>
          <option value="date">Date récente</option>
          <option value="status">Statut</option>
        </select>
      </div>

      <!-- TABLE -->
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Projet</th>
              <th>Technologies</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (p of filtered; track p.id) {
              <tr>
                <td>
                  <div class="flex items-center gap-3">
                    <div class="row-icon" [style.background]="p.color">{{ p.initial }}</div>
                    <strong>{{ p.name }}</strong>
                  </div>
                </td>
                <td class="tech-cell">{{ p.techs.join(', ') }}</td>
                <td><span class="badge" [class]="getBadge(p.status)">{{ p.status }}</span></td>
                <td class="date-cell">{{ p.date }}</td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn-icon" title="Modifier" (click)="openEdit(p)">✏</button>
                    <button class="btn-icon danger" title="Supprimer" (click)="confirmDelete(p)">✕</button>
                  </div>
                </td>
              </tr>
            }
            @empty {
              <tr><td colspan="5">
                <div class="empty-state"><div class="empty-icon">◈</div><div class="empty-title">Aucun projet trouvé</div></div>
              </td></tr>
            }
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL ADD/EDIT -->
    @if (modalOpen) {
      <div class="modal-backdrop" (click)="closeModal($event)">
        <div class="modal-box">
          <h2 class="modal-title">{{ editMode ? 'Modifier ' + form.value.name : '+ Nouveau projet' }}</h2>
          <form [formGroup]="form" (ngSubmit)="save()">
            <div class="form-row form-row-2">
              <div class="form-group">
                <label>Nom <span class="required">*</span></label>
                <input type="text" formControlName="name" placeholder="TaskFlow">
              </div>
              <div class="form-group">
                <label>Type</label>
                <input type="text" formControlName="type" placeholder="Application Web">
              </div>
            </div>
            <div class="form-group">
              <label>Technologies <span class="required">*</span></label>
              <input type="text" formControlName="techs" placeholder="Angular, RxJS, TypeScript">
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea formControlName="description" rows="3" placeholder="Description courte..."></textarea>
            </div>
            <div class="form-group">
              <label>Description longue</label>
              <textarea formControlName="longDescription" rows="4" placeholder="Description détaillée..."></textarea>
            </div>
            <div class="form-row form-row-2">
              <div class="form-group">
                <label>Couleur</label>
                <input type="color" formControlName="color" style="height:42px; padding:4px 8px;">
              </div>
              <div class="form-group">
                <label>Statut</label>
                <select formControlName="status">
                  <option>Publié</option>
                  <option>Brouillon</option>
                  <option>Privé</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Lien GitHub</label>
              <input type="url" formControlName="github" placeholder="https://github.com/...">
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" (click)="closeModal()">Annuler</button>
              <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
                {{ editMode ? 'Enregistrer' : 'Créer le projet' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- DELETE CONFIRM -->
    @if (deleteTarget) {
      <div class="modal-backdrop" (click)="deleteTarget=null">
        <div class="modal-box" style="max-width:420px" (click)="$event.stopPropagation()">
          <h2 class="modal-title">Supprimer le projet</h2>
          <p style="color:var(--text2);margin-bottom:24px;">Supprimer <strong>{{ deleteTarget.name }}</strong> ? Cette action est irréversible.</p>
          <div class="modal-footer">
            <button class="btn btn-outline" (click)="deleteTarget=null">Annuler</button>
            <button class="btn btn-danger" (click)="doDelete()">Supprimer</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .panel-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 8px; flex-wrap: wrap; }
    .page-title { font-size: 26px; font-weight: 800; letter-spacing: -0.04em; }
    .page-sub { color: var(--text3); font-size: 13px; margin-top: 4px; margin-bottom: 28px; }
    .toolbar { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
    .search-wrap { position: relative; flex: 1; min-width: 200px; }
    .si { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 13px; pointer-events: none; }
    .search-wrap input { padding-left: 40px !important; }
    .sort-select { width: auto; min-width: 140px; }
    .table-wrap { overflow-x: auto; }
    .tech-cell { color: var(--text2); font-size: 13px; max-width: 200px; }
    .date-cell { color: var(--text2); font-size: 13px; white-space: nowrap; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.55); backdrop-filter: blur(4px); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 2rem; }
    .modal-box { background: var(--surface); border-radius: var(--radius-lg); border: 1px solid var(--border); box-shadow: var(--shadow-xl); padding: 36px 40px; width: 100%; max-width: 580px; max-height: 90vh; overflow-y: auto; animation: modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1); }
    @keyframes modalIn { from { opacity:0; transform: scale(0.9) translateY(20px); } to { opacity:1; transform:none; } }
  `]
})
export class AdminProjectsComponent implements OnInit {
  all: Project[] = [];
  filtered: Project[] = [];
  query = '';
  sortKey = '';
  modalOpen = false;
  editMode = false;
  editId: number | null = null;
  deleteTarget: Project | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    type: ['Application Web'],
    techs: ['', Validators.required],
    description: [''],
    longDescription: [''],
    color: ['#7c3aed'],
    status: ['Publié'],
    github: [''],
  });

  get publishedCount(): number { return this.all.filter(p => p.status === 'Publié').length; }

  constructor(private data: DataService, private fb: FormBuilder, private toast: ToastService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.all = [...this.data.projects];
    this.applyFilters();
  }

  applyFilters(): void {
    let r = [...this.all];
    if (this.query) {
      const q = this.query.toLowerCase();
      r = r.filter(p => p.name.toLowerCase().includes(q) || p.techs.join(' ').toLowerCase().includes(q));
    }
    if (this.sortKey === 'name') r.sort((a, b) => a.name.localeCompare(b.name));
    if (this.sortKey === 'status') r.sort((a, b) => a.status.localeCompare(b.status));
    this.filtered = r;
  }

  getBadge(s: string): string {
    return s === 'Publié' ? 'badge badge-success' : s === 'Brouillon' ? 'badge badge-warning' : 'badge badge-muted';
  }

  openAdd(): void { this.editMode = false; this.editId = null; this.form.reset({ color: '#7c3aed', status: 'Publié', type: 'Application Web' }); this.modalOpen = true; }

  openEdit(p: Project): void {
    this.editMode = true; this.editId = p.id;
    this.form.patchValue({ ...p, techs: p.techs.join(', ') });
    this.modalOpen = true;
  }

  closeModal(event?: MouseEvent): void {
    if (!event || (event.target as HTMLElement).classList.contains('modal-backdrop')) this.modalOpen = false;
  }

  save(): void {
    if (this.form.invalid) return;
    const v = this.form.value;
    const payload: any = {
      ...v,
      techs: (v.techs as string).split(',').map((t: string) => t.trim()).filter(Boolean),
      initial: (v.name as string)[0].toUpperCase(),
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      year: String(new Date().getFullYear()),
    };
    if (this.editMode && this.editId) {
      this.data.updateProject(this.editId, payload);
      this.toast.success('Projet mis à jour ✓');
    } else {
      this.data.addProject(payload);
      this.toast.success('Projet créé ✓');
    }
    this.modalOpen = false;
    this.load();
  }

  confirmDelete(p: Project): void { this.deleteTarget = p; }

  doDelete(): void {
    if (!this.deleteTarget) return;
    this.data.deleteProject(this.deleteTarget.id);
    this.toast.success('Projet supprimé');
    this.deleteTarget = null;
    this.load();
  }
}
