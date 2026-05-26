import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    title: 'Connexion — DevFolio'
  },
  {
    path: 'accueil',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'DevFolio — Sana Alaoui'
  },
  {
    path: 'projets',
    loadComponent: () => import('./features/projects/project-list/project-list.component').then(m => m.ProjectListComponent),
    title: 'Projets — DevFolio'
  },
  {
    path: 'projets/:id',
    loadComponent: () => import('./features/projects/project-detail/project-detail.component').then(m => m.ProjectDetailComponent),
    title: 'Projet — DevFolio'
  },
  {
    path: 'competences',
    loadComponent: () => import('./features/skills/skills.component').then(m => m.SkillsComponent),
    title: 'Compétences — DevFolio'
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact — DevFolio'
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./features/admin/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', loadComponent: () => import('./features/admin/overview/overview.component').then(m => m.OverviewComponent), title: 'Admin — Vue d\'ensemble' },
      { path: 'projets', loadComponent: () => import('./features/admin/admin-projects/admin-projects.component').then(m => m.AdminProjectsComponent), title: 'Admin — Projets' },
      { path: 'competences', loadComponent: () => import('./features/admin/admin-skills/admin-skills.component').then(m => m.AdminSkillsComponent), title: 'Admin — Compétences' },
      { path: 'messages', loadComponent: () => import('./features/admin/admin-messages/admin-messages.component').then(m => m.AdminMessagesComponent), title: 'Admin — Messages' },
      { path: 'parametres', loadComponent: () => import('./features/admin/admin-settings/admin-settings.component').then(m => m.AdminSettingsComponent), title: 'Admin — Paramètres' },
    ]
  },
  { path: '**', redirectTo: 'accueil' }
];
