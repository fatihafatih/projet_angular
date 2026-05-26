# DevFolio — Portfolio Angular 21

Portfolio professionnel avec interface publique et back-office admin.

## Prérequis
- Node.js 18+
- Angular CLI v21 (`npm install -g @angular/cli`)

## Installation

```bash
npm install
ng serve
```

Ouvrir : http://localhost:4200

## Connexion Admin

- **URL** : http://localhost:4200/login
- **Identifiant** : admin
- **Mot de passe** : 1234

## Structure

```
src/app/
├── core/
│   ├── models/         # Interfaces TypeScript
│   ├── services/       # DataService, AuthService, ThemeService, ToastService
│   └── guards/         # authGuard
├── shared/components/  # ProjectCard, ToastContainer
├── layout/             # Navbar, Footer
└── features/
    ├── auth/login/
    ├── home/
    ├── projects/       # Liste + Détail
    ├── skills/
    ├── contact/        # Reactive Forms
    └── admin/
        ├── admin-layout/    # Sidebar + AuthGuard
        ├── overview/
        ├── admin-projects/  # CRUD complet
        ├── admin-skills/    # CRUD complet
        ├── admin-messages/  # Inbox
        └── admin-settings/
```

## Routes

| Route | Description |
|-------|-------------|
| `/accueil` | Page d'accueil publique |
| `/projets` | Liste des projets |
| `/projets/:id` | Détail d'un projet |
| `/competences` | Page compétences |
| `/contact` | Formulaire de contact |
| `/login` | Connexion admin |
| `/admin` | Dashboard admin (protégé) |
| `/admin/projets` | CRUD projets |
| `/admin/competences` | CRUD compétences |
| `/admin/messages` | Messages reçus |
| `/admin/parametres` | Paramètres du site |
