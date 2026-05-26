import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../core/services/data.service';
import { ToastService } from '../../../core/services/toast.service';
import { Message } from '../../../core/models/index';

@Component({
  selector: 'app-admin-messages',
  standalone: true,
  imports: [],
  template: `
    <div>
      <div class="panel-header">
        <div>
          <h1 class="page-title">Messages</h1>
          <p class="page-sub">{{ unreadCount }} message{{ unreadCount !== 1 ? 's' : '' }} non lu{{ unreadCount !== 1 ? 's' : '' }} sur {{ messages.length }}</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline btn-sm" (click)="markAllRead()">Tout marquer lu</button>
        </div>
      </div>

      <!-- FILTER TABS -->
      <div class="filter-bar" style="margin-bottom:24px;">
        <button class="filter-btn" [class.active]="filter==='all'" (click)="filter='all'">Tous ({{ messages.length }})</button>
        <button class="filter-btn" [class.active]="filter==='unread'" (click)="filter='unread'">Non lus ({{ unreadCount }})</button>
        <button class="filter-btn" [class.active]="filter==='read'" (click)="filter='read'">Lus ({{ messages.length - unreadCount }})</button>
      </div>

      <!-- MESSAGE LIST -->
      <div class="message-list">
        @for (m of filteredMessages; track m.id) {
          <div class="message-card card" [class.unread]="m.unread" (click)="expandId = expandId === m.id ? null : m.id">
            <div class="msg-header">
              <div class="msg-avatar" [style.background]="getColor(m.name)">{{ m.name[0] }}</div>
              <div class="msg-meta">
                <div class="msg-name">
                  {{ m.name }}
                  @if (m.unread) { <span class="new-badge">Nouveau</span> }
                </div>
                <div class="msg-email">{{ m.email }} · {{ m.time }}</div>
              </div>
              <div class="msg-subject">{{ m.subject }}</div>
              <div class="msg-actions" (click)="$event.stopPropagation()">
                @if (m.unread) {
                  <button class="btn btn-outline btn-sm" (click)="markRead(m.id)">Marquer lu</button>
                }
                <button class="btn btn-icon danger" (click)="deleteMsg(m.id)" title="Supprimer">✕</button>
              </div>
            </div>
            @if (expandId === m.id) {
              <div class="msg-body-expanded">
                {{ m.body }}
                <div class="msg-reply">
                  <a [href]="'mailto:' + m.email" class="btn btn-primary btn-sm">↩ Répondre par email</a>
                </div>
              </div>
            }
          </div>
        }
        @empty {
          <div class="empty-state">
            <div class="empty-icon">✉</div>
            <div class="empty-title">Aucun message</div>
            <div class="empty-desc">{{ filter === 'unread' ? 'Tous les messages ont été lus' : 'Votre boîte est vide' }}</div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .panel-header { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:8px; }
    .page-title { font-size:26px; font-weight:800; letter-spacing:-0.04em; }
    .page-sub { color:var(--text3); font-size:13px; margin-top:4px; margin-bottom:28px; }
    .message-list { display:flex; flex-direction:column; gap:12px; }
    .message-card { cursor:pointer; overflow:hidden; transition: all 0.2s; }
    .message-card.unread { border-left:3px solid var(--accent); }
    .msg-header { display:flex; align-items:center; gap:14px; padding:18px 20px; }
    .msg-avatar { width:42px; height:42px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'Syne',sans-serif; font-weight:800; color:white; font-size:17px; flex-shrink:0; }
    .msg-meta { min-width:0; }
    .msg-name { font-weight:600; font-size:14px; display:flex; align-items:center; gap:8px; }
    .new-badge { background:var(--accent); color:white; font-size:10px; padding:2px 7px; border-radius:50px; font-weight:700; }
    .msg-email { font-size:12px; color:var(--text3); margin-top:2px; }
    .msg-subject { flex:1; font-size:14px; font-weight:500; padding:0 16px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .msg-actions { display:flex; gap:8px; align-items:center; flex-shrink:0; }
    .msg-body-expanded { padding:0 20px 20px 76px; font-size:14px; color:var(--text2); line-height:1.7; border-top:1px solid var(--border); padding-top:16px; }
    .msg-reply { margin-top:16px; }
  `]
})
export class AdminMessagesComponent implements OnInit {
  messages: Message[] = [];
  filter: 'all' | 'unread' | 'read' = 'all';
  expandId: number | null = null;

  get unreadCount(): number { return this.messages.filter(m => m.unread).length; }
  get filteredMessages(): Message[] {
    if (this.filter === 'unread') return this.messages.filter(m => m.unread);
    if (this.filter === 'read') return this.messages.filter(m => !m.unread);
    return this.messages;
  }

  constructor(private data: DataService, private toast: ToastService) {}

  ngOnInit(): void { this.data.messages$.subscribe(msgs => this.messages = msgs); }

  markRead(id: number): void { this.data.markMessageRead(id); }
  markAllRead(): void { this.data.markAllRead(); this.toast.success('Tous les messages marqués comme lus'); }
  deleteMsg(id: number): void { this.data.deleteMessage(id); this.toast.success('Message supprimé'); }

  getColor(name: string): string {
    const colors = ['#7c3aed', '#059669', '#0891b2', '#d97706', '#dc2626', '#1d4ed8'];
    return colors[name.charCodeAt(0) % colors.length];
  }
}
