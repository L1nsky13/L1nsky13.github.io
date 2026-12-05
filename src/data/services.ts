import type { Service, Skill } from "../types.ts";

export const services: Service[] = [
  {
    icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8"/>',
    title: "Sites vitrines",
    text: "Des sites clairs, rapides et responsives pour des clubs, associations et petites structures, comme les maquettes que j'ai proposées au BVHC Peyrollais et au HBC Pertuis.",
  },
  {
    icon: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    title: "Intégration front-end",
    text: "Transformer une maquette en pages accessibles ou en composants React + TypeScript fidèles au design.",
  },
  {
    icon: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    title: "Back-end & API",
    text: "Serveurs et API REST en Node.js / TypeScript, Go ou Python (FastAPI), avec une base SQL derrière.",
  },
  {
    icon: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    title: "Automatisation",
    text: "Scripts qui récupèrent et mettent à jour des données tout seuls (résultats sportifs, exports), déclenchés par GitHub Actions.",
  },
];

export const skills: Skill[] = [
  { name: "HTML, CSS, JS", detail: "Depuis le lycée : sites dynamiques front & back", level: 4 },
  { name: "TypeScript", detail: "Typage strict, React, scripts Node.js", level: 3 },
  { name: "Node.js", detail: "Express, module http natif, EJS", level: 3 },
  { name: "React", detail: "Composants, hooks, Context, Vite", level: 3 },
  { name: "Go", detail: "Serveurs web, templates, consommation d'API", level: 3 },
  { name: "Python", detail: "FastAPI, scripts d'automatisation", level: 3 },
  { name: "SQL", detail: "Requêtes, création de tables et relations", level: 2 },
  { name: "Java", detail: "Notions de base", level: 1 },
];

export const tools = ["Git", "GitHub Actions", "Docker", "Scalingo", "esbuild", "VS Code"];
