import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DataService } from '../../../core/services/data.service';
import { ToastService } from '../../../core/services/toast.service';
import { Skill } from '../../../core/models/index';

@Component({
  selector: 'app-admin-skills',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div>
      <div class="panel-header">
        <div>
          <h1 class="page-title">Compétences</h1>
          <p class="page-sub">{{ skills.length }} compétence{{ skills.length>1?'s':'' }} enregistrée{{ skills.length>1?'s':'' }}</p>
        </div>
        <button class="btn btn-primary" (click)="openAdd()">+ Nouvelle compétence</button>
      </div>

      <!-- CATEGORY TABS -->
      <div class="filter-bar" style="margin-bottom:24px;">
        <button class="filter-btn" [class.active]="activeCategory==='Toutes'" (click)="activeCategory='Toutes'">Toutes</button>
        @for (c of categories; track c) {
          <button class="filter-btn" [class.active]="activeCategory===c" (click)="activeCategory=c">{{ c }}</button>
        }
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Compétence</th>
              <th>Niveau</th>
              <th>Catégorie</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (s of filteredSkills; track s.id) {
              <tr>
                <td>
                  <div class="flex items-center gap-3">
                    <span class="s-icon">{{ s.icon }}</span>
                    <strong>{{ s.name }}</strong>
                  </div>
                </td>
                <td>
                  <div class="level-cell">
                    <div class="level-bar">
                      <div class="level-fill" [style.width.%]="animated ? s.level : 0"></div>
                    </div>
                    <span class="level-pct">{{ s.level }}%</span>
                  </div>
                </td>
                <td><span class="tech-tag" style="font-size:12px;">{{ s.category }}</span></td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn-icon" (click)="openEdit(s)">✏</button>
                    <button class="btn-icon danger" (click)="deleteTarget=s">✕</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL -->
    @if (modalOpen) {
      <div class="modal-backdrop" (click)="closeModal($event)">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <h2 class="modal-title">{{ editMode ? 'Modifier' : '+ Nouvelle compétence' }}</h2>
          <form [formGroup]="form" (ngSubmit)="save()">
            <div class="form-row form-row-2">
              <div class="form-group">
                <label>Nom <span class="required">*</span></label>
                <input type="text" formControlName="name" placeholder="Angular">
              </div>
              <div class="form-group">
                <label>Emoji/Icône</label>
                <input type="text" formControlName="icon" placeholder="🔺">
              </div>
            </div>
            <div class="form-group">
              <label>Niveau — {{ form.value.level }}%</label>
              <input type="range" formControlName="level" min="0" max="100" style="width:100%;margin-top:8px;accent-color:var(--accent);">
            </div>
            <div class="form-group">
              <label>Catégorie</label>
              <select formControlName="category">
                <option>Frontend</option>
                <option>Backend</option>
                <option>Langage</option>
                <option>Outils</option>
                <option>Design</option>
              </select>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" (click)="modalOpen=false">Annuler</button>
              <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
                {{ editMode ? 'Enregistrer' : 'Ajouter' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- DELETE -->
    @if (deleteTarget) {
      <div class="modal-backdrop" (click)="deleteTarget=null">
        <div class="modal-box" style="max-width:400px" (click)="$event.stopPropagation()">
          <h2 class="modal-title">Supprimer la compétence</h2>
          <p style="color:var(--text2);margin-bottom:24px;">Supprimer <strong>{{ deleteTarget.name }}</strong> ?</p>
          <div class="modal-footer">
            <button class="btn btn-outline" (click)="deleteTarget=null">Annuler</button>
            <button class="btn btn-danger" (click)="doDelete()">Supprimer</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .panel-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 8px; }
    .page-title { font-size: 26px; font-weight: 800; letter-spacing: -0.04em; }
    .page-sub { color: var(--text3); font-size: 13px; margin-top: 4px; margin-bottom: 28px; }
    .table-wrap { overflow-x: auto; }
    .s-icon { font-size: 20px; }
    .level-cell { display: flex; align-items: center; gap: 12px; }
    .level-bar { width: 120px; height: 5px; background: var(--border); border-radius: 3px; overflow: hidden; }
    .level-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 3px; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }
    .level-pct { font-size: 13px; font-weight: 600; color: var(--accent); min-width: 38px; }
    .modal-backdrop { position:fixed;inset:0;background:rgba(0,0,0,0.55);backdrop-filter:blur(4px);z-index:900;display:flex;align-items:center;justify-content:center;padding:2rem; }
    .modal-box { background:var(--surface);border-radius:var(--radius-lg);border:1px solid var(--border);box-shadow:var(--shadow-xl);padding:36px 40px;width:100%;max-width:500px;max-height:90vh;overflow-y:auto;animation:modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1); }
    @keyframes modalIn { from{opacity:0;transform:scale(0.9) translateY(20px);}to{opacity:1;transform:none;} }
  `]
})
export class AdminSkillsComponent implements OnInit, AfterViewInit {
  skills: Skill[] = [];
  categories: string[] = [];
  activeCategory = 'Toutes';
  modalOpen = false;
  editMode = false;
  editId: number | null = null;
  deleteTarget: Skill | null = null;
  animated = false;

  form = this.fb.group({
    name: ['', Validators.required],
    icon: ['⭐'],
    level: [75],
    category: ['Frontend'],
  });

  get filteredSkills(): Skill[] {
    return this.activeCategory === 'Toutes' ? this.skills : this.skills.filter(s => s.category === this.activeCategory);
  }

  constructor(private data: DataService, private fb: FormBuilder, private toast: ToastService) {}

  ngOnInit(): void { this.load(); }
  ngAfterViewInit(): void { setTimeout(() => this.animated = true, 200); }

  load(): void {
    this.skills = [...this.data.skills];
    this.categories = [...new Set(this.skills.map(s => s.category))];
  }

  openAdd(): void { this.editMode = false; this.editId = null; this.form.reset({ icon: '⭐', level: 75, category: 'Frontend' }); this.modalOpen = true; }

  openEdit(s: Skill): void { this.editMode = true; this.editId = s.id; this.form.patchValue(s); this.modalOpen = true; }

  closeModal(event?: MouseEvent): void {
    if (!event || (event.target as HTMLElement).classList.contains('modal-backdrop')) this.modalOpen = false;
  }

  save(): void {
    if (this.form.invalid) return;
    const v = this.form.value as any;
    if (this.editMode && this.editId) {
      this.data.updateSkill(this.editId, v);
      this.toast.success('Compétence mise à jour ✓');
    } else {
      this.data.addSkill(v);
      this.toast.success('Compétence ajoutée ✓');
    }
    this.modalOpen = false;
    this.load();
  }

  doDelete(): void {
    if (!this.deleteTarget) return;
    this.data.deleteSkill(this.deleteTarget.id);
    this.toast.success('Compétence supprimée');
    this.deleteTarget = null;
    this.load();
  }
}
