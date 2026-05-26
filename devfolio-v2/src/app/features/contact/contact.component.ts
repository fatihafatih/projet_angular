import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DataService } from '../../core/services/data.service';
import { ToastService } from '../../core/services/toast.service';
import { NavbarComponent } from '../../layout/navbar/navbar.component';
import { FooterComponent } from '../../layout/footer/footer.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <main class="page-enter">
      <div class="contact-layout container section">

        <!-- FORM SIDE -->
        <div class="contact-form-side">
          <div class="section-heading">
            <span class="section-tag">Parlons</span>
            <h1 class="section-title">Votre projet</h1>
            <p class="section-subtitle contact-italic">Une idée, une collaboration, une question ? Envoyez-moi un message.</p>
          </div>

          @if (sent) {
            <div class="success-box">
              <div class="success-icon">✓</div>
              <h3>Message envoyé !</h3>
              <p>Je vous répondrai dans les plus brefs délais. À bientôt !</p>
              <button class="btn btn-primary btn-sm" (click)="sent=false; form.reset()">Envoyer un autre message</button>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="form-row form-row-2">
                <div class="form-group">
                  <label>Nom <span class="required">*</span></label>
                  <input type="text" formControlName="name" placeholder="Votre nom complet">
                  @if (f['name'].invalid && f['name'].touched) {
                    <span class="field-error">⚠ Le nom est requis</span>
                  }
                </div>
                <div class="form-group">
                  <label>E-mail <span class="required">*</span></label>
                  <input type="email" formControlName="email" placeholder="you@example.com">
                  @if (f['email'].invalid && f['email'].touched) {
                    <span class="field-error">⚠ Email invalide</span>
                  }
                </div>
              </div>
              <div class="form-group">
                <label>Sujet <span class="required">*</span></label>
                <input type="text" formControlName="subject" placeholder="Collaboration sur un projet Angular">
                @if (f['subject'].invalid && f['subject'].touched) {
                  <span class="field-error">⚠ Le sujet est requis</span>
                }
              </div>
              <div class="form-group">
                <label>Message <span class="required">*</span></label>
                <textarea formControlName="message" placeholder="Décrivez votre projet ou votre demande..." rows="6"></textarea>
                @if (f['message'].invalid && f['message'].touched) {
                  <span class="field-error">⚠ Le message est requis (10 caractères min.)</span>
                }
              </div>
              <button type="submit" class="btn btn-primary btn-full btn-lg" [disabled]="loading">
                @if (loading) { <span class="spinner"></span> Envoi en cours… }
                @else { ✉ Envoyer le message }
              </button>
            </form>
          }
        </div>

        <!-- SIDEBAR -->
        <aside class="contact-sidebar">
          <div class="card sidebar-box">
            <h3 class="sidebar-title">Contact direct</h3>
            <div class="contact-items">
              @for (item of contactItems; track item.label) {
                <div class="contact-row">
                  <div class="contact-ico">{{ item.icon }}</div>
                  <div>
                    <div class="contact-label">{{ item.label }}</div>
                    <div class="contact-val">{{ item.value }}</div>
                  </div>
                </div>
              }
            </div>
          </div>

          <div class="card availability-card">
            <div class="avail-dot"></div>
            <div>
              <div class="avail-title">Disponible</div>
              <div class="avail-sub">Ouvert aux missions freelance & CDI</div>
            </div>
          </div>
        </aside>
      </div>
    </main>
    <app-footer />
  `,
  styles: [`
    .contact-layout { display: grid; grid-template-columns: 1fr 360px; gap: 72px; align-items: start; }
    .contact-italic { font-style: italic; }
    .success-box {
      background: var(--success-light); border: 1px solid var(--success);
      border-radius: var(--radius); padding: 40px; text-align: center;
    }
    .success-icon {
      width: 56px; height: 56px; border-radius: 50%; background: var(--success);
      color: white; font-size: 22px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 16px;
    }
    .success-box h3 { font-size: 20px; margin-bottom: 8px; }
    .success-box p { color: var(--text2); margin-bottom: 20px; }
    .sidebar-box { padding: 28px; }
    .sidebar-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; margin-bottom: 20px; }
    .contact-items { display: flex; flex-direction: column; gap: 4px; }
    .contact-row { display: flex; align-items: flex-start; gap: 14px; padding: 12px 0; border-bottom: 1px solid var(--border); }
    .contact-row:last-child { border-bottom: none; }
    .contact-ico {
      width: 36px; height: 36px; border-radius: 50%;
      background: var(--accent-light); border: 1px solid rgba(124,58,237,0.15);
      display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
    }
    .contact-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text3); margin-bottom: 2px; }
    .contact-val { font-size: 13px; font-weight: 500; }
    .availability-card {
      margin-top: 16px; padding: 20px 24px;
      display: flex; align-items: center; gap: 14px;
    }
    .avail-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--success); box-shadow: 0 0 0 3px var(--success-light); flex-shrink: 0; animation: pulse-dot 2s infinite; }
    @keyframes pulse-dot { 0%,100% { box-shadow: 0 0 0 3px var(--success-light); } 50% { box-shadow: 0 0 0 6px transparent; } }
    .avail-title { font-weight: 600; font-size: 14px; color: var(--success); }
    .avail-sub { font-size: 12px; color: var(--text3); margin-top: 2px; }
    .spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 0.6s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 900px) { .contact-layout { grid-template-columns: 1fr; } }
  `]
})
export class ContactComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });
  loading = false;
  sent = false;

  contactItems = [
    { icon: '📧', label: 'Email', value: 'sana@devfolio.ma' },
    { icon: '📱', label: 'Téléphone', value: '+212 6 00 00 00 00' },
    { icon: '📍', label: 'Localisation', value: 'Casablanca, Maroc' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/sana-alaoui' },
    { icon: '⬡', label: 'GitHub', value: 'github.com/sana-alaoui' },
  ];

  get f() { return this.form.controls; }

  constructor(private fb: FormBuilder, private data: DataService, private toast: ToastService) {}

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const { name, email, subject, message } = this.form.value;
    this.data.addMessage({ name: name!, email: email!, subject: subject!, body: message! }).subscribe(() => {
      this.loading = false;
      this.sent = true;
      this.toast.success('Message envoyé avec succès ✓');
    });
  }
}
