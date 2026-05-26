// src/app/core/models/project.model.ts
export interface Project {
  id: number;
  name: string;
  initial: string;
  color: string;
  techs: string[];
  description: string;
  longDescription?: string;
  github: string;
  liveUrl?: string;
  status: 'Publié' | 'Brouillon' | 'Privé';
  date: string;
  year: string;
  type: string;
  featured?: boolean;
}

// src/app/core/models/skill.model.ts
export interface Skill {
  id: number;
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Langage' | 'Outils' | 'Design';
  icon?: string;
}

// src/app/core/models/message.model.ts
export interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  body: string;
  time: string;
  unread: boolean;
  date?: Date;
}

// src/app/core/models/contact-form.model.ts
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
