import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { Project, Skill, Message } from '../models/index';

const MSG_KEY = 'devfolio_messages';

const MOCK_MESSAGES: Message[] = [
  { id: 1, name: 'Karim Benali', email: 'karim@company.ma', subject: 'Collaboration projet Angular', body: "Bonjour Sana, j'ai consulté votre portfolio et je suis très impressionné par la qualité de vos projets Angular. Seriez-vous disponible pour discuter d'une collaboration sur notre application interne ?", time: 'Il y a 2h', unread: true, date: new Date(Date.now() - 2 * 3600000) },
  { id: 2, name: 'Nadia Rachidi', email: 'nadia@startup.io', subject: 'Offre de mission freelance', body: 'Nous cherchons une développeuse Angular expérimentée pour une mission de 3 mois sur notre plateforme SaaS B2B. Le budget est de 5000 DH/mois. La mission peut être en remote total.', time: 'Il y a 5h', unread: true, date: new Date(Date.now() - 5 * 3600000) },
  { id: 3, name: 'Ahmed Tazi', email: 'ahmed@agence.ma', subject: 'Question sur TaskFlow', body: "Super projet ! Je voulais savoir si vous avez utilisé les Signals Angular ou encore RxJS classique pour la gestion d'état dans TaskFlow ? Je travaille sur quelque chose de similaire.", time: 'Hier', unread: true, date: new Date(Date.now() - 24 * 3600000) },
  { id: 4, name: 'Fatima Zohra', email: 'fz@tech.ma', subject: 'Demande de CV', body: "Je suis DRH chez une entreprise tech à Casablanca. Votre profil correspond exactement à nos besoins pour un poste de lead developer Angular. Pouvez-vous nous envoyer votre CV à jour ?", time: 'Il y a 2j', unread: false, date: new Date(Date.now() - 48 * 3600000) },
  { id: 5, name: 'Youssef El Amrani', email: 'y.elamrani@startup.co', subject: 'Partenariat technique', body: "Je lance une startup EdTech et je cherche un CTO technique Angular/Node. J'ai vu votre EduQuiz qui correspond exactement à la vision du produit. Parlons ?", time: 'Il y a 3j', unread: false, date: new Date(Date.now() - 72 * 3600000) },
];

@Injectable({ providedIn: 'root' })
export class DataService {

  private _projects = new BehaviorSubject<Project[]>([
    { id: 1, name: 'TaskFlow', initial: 'T', color: '#3b82f6', techs: ['Angular', 'RxJS', 'TypeScript'], description: 'Application de gestion de tâches avec Kanban, drag & drop, et synchronisation temps réel via RxJS.', longDescription: "TaskFlow est une application de gestion de tâches avancée construite avec Angular 17 et RxJS. Elle offre une interface Kanban intuitive avec drag & drop natif, des notifications en temps réel, une gestion multi-projets et un système de filtres avancés. Le state management est entièrement réalisé avec des BehaviorSubjects RxJS sans NgRx pour rester léger.", github: 'https://github.com/sana-alaoui/taskflow', liveUrl: 'https://taskflow.sana.dev', status: 'Publié', date: '15 mars 2026', year: '2026', type: 'Application Web', featured: true },
    { id: 2, name: 'ShopNow', initial: 'S', color: '#059669', techs: ['Angular', 'Node.js', 'MongoDB'], description: 'Plateforme e-commerce complète avec panier, paiement simulé et dashboard vendeur.', longDescription: "ShopNow est une plateforme e-commerce full-stack avec un front Angular 17 et un backend Node.js/Express. Elle inclut un système de panier avec localStorage, un processus de commande complet, un tableau de bord vendeur avec statistiques temps réel, et une gestion des stocks automatique.", github: 'https://github.com/sana-alaoui/shopnow', status: 'Publié', date: '02 févr. 2026', year: '2026', type: 'E-commerce', featured: true },
    { id: 3, name: 'MétéoCity', initial: 'M', color: '#0891b2', techs: ['Angular', 'REST API', 'OpenWeather'], description: "Application météo avec géolocalisation, prévisions 7 jours et alertes personnalisées.", longDescription: "MétéoCity est une application météo moderne qui utilise l'API OpenWeather pour fournir des prévisions précises. Elle intègre la géolocalisation HTML5, des cartes météo interactives, des alertes personnalisées par SMS simulé, et un historique des données sur 30 jours.", github: 'https://github.com/sana-alaoui/meteocity', status: 'Publié', date: '20 janv. 2026', year: '2026', type: 'Application Web', featured: true },
    { id: 4, name: 'EduQuiz', initial: 'Q', color: '#d97706', techs: ['Angular', 'NgRx', 'Firebase'], description: 'Plateforme de quiz éducatifs avec gestion NgRx, scoring et classements.', longDescription: "EduQuiz est une plateforme éducative avec plus de 500 questions réparties en 12 catégories. Elle utilise NgRx pour la gestion d'état complexe, Firebase pour l'authentification et les scores en temps réel, et un système de niveaux adaptatif basé sur les performances.", github: 'https://github.com/sana-alaoui/eduquiz', status: 'Brouillon', date: '10 avr. 2026', year: '2026', type: 'Éducation' },
    { id: 5, name: 'CryptoTrack', initial: 'B', color: '#7c3aed', techs: ['Angular', 'WebSocket', 'Chart.js'], description: 'Dashboard crypto temps réel via WebSocket avec graphiques et portefeuille simulé.', longDescription: "CryptoTrack connecte en temps réel à des flux WebSocket de données crypto. Il affiche des graphiques dynamiques avec Chart.js, permet de simuler un portefeuille d'investissement, envoie des alertes de prix configurables et propose une analyse technique de base.", github: 'https://github.com/sana-alaoui/cryptotrack', status: 'Privé', date: '05 avr. 2026', year: '2026', type: 'Finance' },
    { id: 6, name: 'FitPlan', initial: 'F', color: '#dc2626', techs: ['React', 'Node.js', 'PostgreSQL'], description: 'Application de planning sportif avec programmes personnalisés et suivi GPS.', longDescription: "FitPlan est une app fitness complète avec génération de programmes d'entraînement personnalisés via IA, suivi GPS des sessions en extérieur, analyse biométrique et intégration avec les wearables les plus populaires.", github: 'https://github.com/sana-alaoui/fitplan', status: 'Publié', date: '12 déc. 2025', year: '2025', type: 'Santé' },
    { id: 7, name: 'DesignHub', initial: 'D', color: '#0f766e', techs: ['React', 'TypeScript', 'Prisma'], description: 'Portfolio collaboratif de designers avec système de vote et export PDF.', longDescription: "DesignHub est une communauté en ligne pour les designers. Elle offre un système de showcase de projets, un moteur de recherche par style et technologie, des votes et commentaires, et une génération automatique de présentations PDF.", github: 'https://github.com/sana-alaoui/designhub', status: 'Brouillon', date: '28 nov. 2025', year: '2025', type: 'Design' },
    { id: 8, name: 'NewsFlow', initial: 'N', color: '#1d4ed8', techs: ['Node.js', 'REST API', 'Redis'], description: 'Agrégateur de news avec IA pour catégorisation et newsletters personnalisées.', longDescription: "NewsFlow agrège des milliers de sources d'actualité et utilise le NLP pour catégoriser et résumer automatiquement les articles. Il génère des newsletters personnalisées selon les centres d'intérêt de chaque utilisateur, avec un système de cache Redis pour des performances optimales.", github: 'https://github.com/sana-alaoui/newsflow', status: 'Brouillon', date: '15 oct. 2025', year: '2025', type: 'Media' },
  ]);

  private _skills = new BehaviorSubject<Skill[]>([
    { id: 1, name: 'Angular', level: 95, category: 'Frontend', icon: '🔺' },
    { id: 2, name: 'TypeScript', level: 90, category: 'Langage', icon: '📘' },
    { id: 3, name: 'RxJS', level: 85, category: 'Frontend', icon: '🔄' },
    { id: 4, name: 'NgRx', level: 75, category: 'Frontend', icon: '🗃️' },
    { id: 5, name: 'Node.js', level: 80, category: 'Backend', icon: '🟢' },
    { id: 6, name: 'REST API', level: 88, category: 'Backend', icon: '🔗' },
    { id: 7, name: 'MongoDB', level: 72, category: 'Backend', icon: '🍃' },
    { id: 8, name: 'PostgreSQL', level: 68, category: 'Backend', icon: '🐘' },
    { id: 9, name: 'React', level: 65, category: 'Frontend', icon: '⚛️' },
    { id: 10, name: 'SCSS / CSS', level: 92, category: 'Design', icon: '🎨' },
    { id: 11, name: 'Git / GitHub', level: 90, category: 'Outils', icon: '⬡' },
    { id: 12, name: 'Docker', level: 60, category: 'Outils', icon: '🐳' },
    { id: 13, name: 'WebSocket', level: 70, category: 'Backend', icon: '📡' },
    { id: 14, name: 'Figma', level: 78, category: 'Design', icon: '✏️' },
  ]);

  // ── Messages : persisted in localStorage ──────────────────────────────────
  private _messages = new BehaviorSubject<Message[]>(this.loadMessages());

  private loadMessages(): Message[] {
    try {
      const raw = localStorage.getItem(MSG_KEY);
      if (raw) {
        const parsed: any[] = JSON.parse(raw);
        // Restore Date objects (JSON.stringify converts them to strings)
        return parsed.map(m => ({ ...m, date: new Date(m.date) }));
      }
    } catch { /* ignore parse errors */ }
    // First run: seed with mock messages and save them
    this.persist(MOCK_MESSAGES);
    return MOCK_MESSAGES;
  }

  private persist(msgs: Message[]): void {
    try { localStorage.setItem(MSG_KEY, JSON.stringify(msgs)); } catch { /* quota exceeded? ignore */ }
  }
  // ─────────────────────────────────────────────────────────────────────────

  get projects$(): Observable<Project[]> { return this._projects.asObservable(); }
  get skills$(): Observable<Skill[]> { return this._skills.asObservable(); }
  get messages$(): Observable<Message[]> { return this._messages.asObservable(); }

  get projects(): Project[] { return this._projects.getValue(); }
  get skills(): Skill[] { return this._skills.getValue(); }
  get messages(): Message[] { return this._messages.getValue(); }

  getProjectById(id: number): Project | undefined {
    return this._projects.getValue().find(p => p.id === id);
  }

  // Projects CRUD
  addProject(project: Omit<Project, 'id'>): void {
    const current = this._projects.getValue();
    const newProject = { ...project, id: Date.now() };
    this._projects.next([...current, newProject]);
  }

  updateProject(id: number, changes: Partial<Project>): void {
    const current = this._projects.getValue();
    this._projects.next(current.map(p => p.id === id ? { ...p, ...changes } : p));
  }

  deleteProject(id: number): void {
    this._projects.next(this._projects.getValue().filter(p => p.id !== id));
  }

  // Skills CRUD
  addSkill(skill: Omit<Skill, 'id'>): void {
    const current = this._skills.getValue();
    this._skills.next([...current, { ...skill, id: Date.now() }]);
  }

  updateSkill(id: number, changes: Partial<Skill>): void {
    this._skills.next(this._skills.getValue().map(s => s.id === id ? { ...s, ...changes } : s));
  }

  deleteSkill(id: number): void {
    this._skills.next(this._skills.getValue().filter(s => s.id !== id));
  }

  // Messages — every mutation persists to localStorage ──────────────────────
  markMessageRead(id: number): void {
    const updated = this._messages.getValue().map(m => m.id === id ? { ...m, unread: false } : m);
    this._messages.next(updated);
    this.persist(updated);
  }

  markAllRead(): void {
    const updated = this._messages.getValue().map(m => ({ ...m, unread: false }));
    this._messages.next(updated);
    this.persist(updated);
  }

  addMessage(msg: Omit<Message, 'id' | 'time' | 'unread' | 'date'>): Observable<void> {
    const current = this._messages.getValue();
    const newMsg: Message = {
      ...msg,
      id: Date.now(),
      time: 'À l\'instant',
      unread: true,
      date: new Date()
    };
    const updated = [newMsg, ...current];
    this._messages.next(updated);
    this.persist(updated);                   // ← sauvegarde immédiate
    return of(void 0).pipe(delay(800));
  }

  deleteMessage(id: number): void {
    const updated = this._messages.getValue().filter(m => m.id !== id);
    this._messages.next(updated);
    this.persist(updated);
  }

  get unreadCount(): number {
    return this._messages.getValue().filter(m => m.unread).length;
  }
}
