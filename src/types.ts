export type ExperienceKind = "ete" | "benevolat";

export interface Experience {
  kind: ExperienceKind;
  period: string;
  title: string;
  org: string;
  missions: string[];
  skills: string[];
}

export interface Education {
  period: string;
  title: string;
  school: string;
}

export type Tech = "js" | "go" | "react" | "html";

export interface Project {
  /** Nom du dépôt GitHub (owner/name) — sert aussi à charger les infos en direct */
  repo?: string;
  title: string;
  meta: string;
  description: string;
  tags: string[];
  tech: Tech[];
  /** Classe CSS du visuel de la carte */
  visual: string;
  /** Texte affiché dans le visuel (décoratif) */
  visualText: string;
  /** Capture d'écran de la page d'accueil (public/images/projets/<nom>.jpg) */
  screenshot?: string;
  year: number;
  links?: { label: string; href: string }[];
}

export interface Season {
  season: string;
  team: string;
  matches: number;
  saves: number;
  wins: number;
  draws: number;
  losses: number;
}

export interface Match {
  date: string;
  home: string;
  away: string;
  score: string;
  result: "V" | "N" | "D";
  saves: number;
}

export interface Service {
  icon: string;
  title: string;
  text: string;
}

export interface Skill {
  name: string;
  detail: string;
  level: number; // 1 à 5
}
