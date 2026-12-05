import type { Education, Experience } from "../types.ts";

export const profile = {
  name: "Théodore Najman",
  role: "Développeur web junior",
  school: "Aix Ynov Campus",
  email: "theodore.najman@gmail.com",
  github: "L1nsky13",
  githubUrl: "https://github.com/L1nsky13",
  linkedin: "https://www.linkedin.com/in/th%C3%A9odore-najman-a98a0939a",
  tiktok: "https://www.tiktok.com/@franceendebat27",
  siteUrl: "https://l1nsky13.github.io/",
  roles: ["du front au back.", "en TypeScript.", "en Go et Node.js.", "avec la data et l'IA.", "pour de vrais utilisateurs."],
  stack: ["TypeScript", "Python", "HTML / CSS / JS", "Node.js", "React", "Go", "SQL", "FastAPI", "Java"],
  languages: "Français (natif) · Anglais (B1)",
} as const;

export const mailto = (subject = "Proposition de stage / alternance"): string =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export const experiences: Experience[] = [
  {
    kind: "ete",
    period: "Juil. — Août 2026",
    title: "Agent d'accueil et de caisse saisonnier",
    org: "Métropole Aix-Marseille · Parking du lac de Peyrolles",
    missions: [
      "Gestion de caisse et des encaissements",
      "Accueil et orientation du public",
      "Résolution rapide des imprévus techniques (pannes, barrières)",
    ],
    skills: ["Relation client", "Autonomie", "Gestion d'incidents"],
  },
  {
    kind: "ete",
    period: "Juil. — Août 2024",
    title: "Serveur",
    org: "SAS Manoaia · Buvette du Plantain, Peyrolles-en-Provence",
    missions: [
      "Travail en équipe pendant le rush estival",
      "Gestion du flux de clients",
      "Réactivité face aux imprévus du service",
    ],
    skills: ["Travail d'équipe", "Gestion du stress"],
  },
  {
    kind: "benevolat",
    period: "5 novembre 2026",
    title: "Service aux spectateurs — France / Roumanie",
    org: "Ligue Région Sud de handball · Arena du Pays d'Aix",
    missions: [
      "Recruté par la Ligue Région Sud pour le match de qualification à l'EHF Euro 2028 de l'équipe de France",
      "Contrôle et scan des billets à l'entrée des spectateurs",
      "Démontage du terrain après la rencontre",
    ],
    skills: ["Accueil du public", "Événement international", "Travail en équipe"],
  },
  {
    kind: "benevolat",
    period: "Depuis 2026",
    title: "Entraîneur des gardiens U18",
    org: "BVHC Peyrollais · Gymnase St-Roch",
    missions: [
      "Analyse des comportements et du placement des gardiens dans leur cage",
      "Préparation et animation des séances spécifiques",
    ],
    skills: ["Pédagogie", "Analyse"],
  },
  {
    kind: "benevolat",
    period: "Depuis 2025",
    title: "Coach / Entraîneur U7",
    org: "BVHC Peyrollais · Gymnase St-Roch",
    missions: [
      "Organisation des entraînements et gestion du groupe",
      "Renfort sur les autres sections lors des absences de coachs (entraînements et matchs)",
    ],
    skills: ["Leadership", "Organisation"],
  },
  {
    kind: "benevolat",
    period: "Depuis 2022",
    title: "Bénévole événementiel",
    org: "Comité des fêtes de Peyrolles-en-Provence",
    missions: ["Organisation d'événements mobilisant plus de 100 bénévoles"],
    skills: ["Coordination", "Engagement associatif"],
  },
];

export const education: Education[] = [
  { period: "Depuis 2026", title: "Bachelor IA & Data — 2e année", school: "Aix Ynov Campus, Aix-en-Provence" },
  { period: "2025 — 2026", title: "Bachelor Informatique — 1re année", school: "Aix Ynov Campus, Aix-en-Provence" },
  { period: "2022 — 2025", title: "Baccalauréat Général", school: "Lycée Paul-Cézanne, Aix-en-Provence" },
];
