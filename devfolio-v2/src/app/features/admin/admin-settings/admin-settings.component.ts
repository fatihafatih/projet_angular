import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div>
      <h1 class="page-title">Paramètres</h1>
      <p class="page-sub">Personnalisez les informations de votre portfolio</p>

      <div class="settings-grid">
        <!-- Profile -->
        <div class="card settings-card">
          <h2 class="settings-section-title">Profil public</h2>
          <form [formGroup]="profileForm" (ngSubmit)="saveProfile()">
            <div class="avatar-upload">
              <div class="upload-avatar">S</div>
              <div>
                <div class="upload-name">Photo de profil</div>
                <button type="button" class="btn btn-outline btn-sm">Changer</button>
              </div>
            </div>
            <div class="form-row form-row-2">
              <div class="form-group">
                <label>Prénom</label>
                <input type="text" formControlName="firstName">
              </div>
              <div class="form-group">
                <label>Nom</label>
                <input type="text" formControlName="lastName">
              </div>
            </div>
            <div class="form-group">
              <label>Titre professionnel</label>
              <input type="text" formControlName="title">
            </div>
            <div class="form-group">
              <label>Localisation</label>
              <input type="text" formControlName="location">
            </div>
            <div class="form-group">
              <label>Bio (affiché dans le hero)</label>
              <textarea formControlName="bio" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Enregistrer le profil</button>
          </form>
        </div>

        <!-- Contact info -->
        <div class="card settings-card">
          <h2 class="settings-section-title">Informations de contact</h2>
          <form [formGroup]="contactForm" (ngSubmit)="saveContact()">
            <div class="form-group">
              <label>Email</label>
              <input type="email" formControlName="email">
            </div>
            <div class="form-group">
              <label>Téléphone</label>
              <input type="text" formControlName="phone">
            </div>
            <div class="form-group">
              <label>LinkedIn</label>
              <input type="url" formControlName="linkedin">
            </div>
            <div class="form-group">
              <label>GitHub</label>
              <input type="url" formControlName="github">
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>
          </form>
        </div>

        <!-- Security -->
        <div class="card settings-card">
          <h2 class="settings-section-title">Sécurité</h2>
          <form [formGroup]="securityForm" (ngSubmit)="changePassword()">
            <div class="form-group">
              <label>Mot de passe actuel</label>
              <input type="password" formControlName="currentPass" placeholder="••••">
            </div>
            <div class="form-group">
              <label>Nouveau mot de passe</label>
              <input type="password" formControlName="newPass" placeholder="••••">
            </div>
            <div class="form-group">
              <label>Confirmer</label>
              <input type="password" formControlName="confirmPass" placeholder="••••">
            </div>
            <button type="submit" class="btn btn-outline btn-sm">Changer le mot de passe</button>
          </form>
        </div>

        <!-- Danger zone -->
        <div class="card settings-card danger-zone">
          <h2 class="settings-section-title" style="color:var(--danger)">Zone de danger</h2>
          <p class="danger-desc">Ces actions sont irréversibles. Procédez avec précaution.</p>
          <div class="danger-actions">
            <button class="btn btn-outline btn-sm" (click)="exportData()">↓ Exporter les données</button>
            <button class="btn btn-danger btn-sm" (click)="confirmReset()">Réinitialiser le portfolio</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-title { font-size:26px; font-weight:800; letter-spacing:-0.04em; }
    .page-sub { color:var(--text3); font-size:13px; margin-top:4px; margin-bottom:36px; }
    .settings-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(420px, 1fr)); gap:24px; }
    .settings-card { padding:28px 32px; }
    .settings-section-title { font-family:'Syne',sans-serif; font-weight:700; font-size:16px; margin-bottom:24px; padding-bottom:14px; border-bottom:1px solid var(--border); }
    .avatar-upload { display:flex; align-items:center; gap:18px; margin-bottom:24px; }
    .upload-avatar { width:56px; height:56px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; font-family:'Syne',sans-serif; font-weight:800; color:white; font-size:22px; flex-shrink:0; }
    .upload-name { font-size:13px; color:var(--text2); margin-bottom:8px; }
    .danger-zone { border-color:rgba(239,68,68,0.2); }
    .danger-desc { color:var(--text2); font-size:13px; margin-bottom:20px; }
    .danger-actions { display:flex; gap:12px; flex-wrap:wrap; }
  `]
})
export class AdminSettingsComponent {
  profileForm = this.fb.group({
    firstName: ['Sana'],
    lastName: ['Alaoui'],
    title: ['Développeuse Full-Stack · Angular & Node.js'],
    location: ['Casablanca, Maroc'],
    bio: ['Passionnée par la création d\'interfaces performantes et élégantes.'],
  });

  contactForm = this.fb.group({
    email: ['sana@devfolio.ma'],
    phone: ['+212 6 00 00 00 00'],
    linkedin: ['https://linkedin.com/in/sana-alaoui'],
    github: ['https://github.com/sana-alaoui'],
  });

  securityForm = this.fb.group({
    currentPass: [''],
    newPass: [''],
    confirmPass: [''],
  });

  constructor(private fb: FormBuilder, private toast: ToastService) {}

  saveProfile(): void { this.toast.success('Profil enregistré ✓'); }
  saveContact(): void { this.toast.success('Informations de contact sauvegardées ✓'); }

  changePassword(): void {
    const { currentPass, newPass, confirmPass } = this.securityForm.value;
    if (currentPass !== '1234') { this.toast.error('Mot de passe actuel incorrect'); return; }
    if (newPass !== confirmPass) { this.toast.error('Les mots de passe ne correspondent pas'); return; }
    this.toast.success('Mot de passe mis à jour ✓');
    this.securityForm.reset();
  }

  exportData(): void {
    this.toast.info('Export des données en cours…');
  }

  confirmReset(): void {
    if (confirm('Réinitialiser toutes les données du portfolio ? Cette action est irréversible.')) {
      this.toast.success('Portfolio réinitialisé');
    }
  }
}
