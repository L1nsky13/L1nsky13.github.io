import type { Page } from "./templates/layout.ts";
import { contactPage } from "./templates/pages/contact.ts";
import { experiencesPage } from "./templates/pages/experiences.ts";
import { home } from "./templates/pages/home.ts";
import { interestPage } from "./templates/pages/interest.ts";
import { projectsPage } from "./templates/pages/projects.ts";
import { servicesPage } from "./templates/pages/services.ts";

const name = "Théodore Najman";

export const pages: Page[] = [
  {
    key: "accueil",
    file: "index.html",
    label: "Accueil",
    title: `${name} — Développeur web junior · Stage & alternance`,
    description:
      "Portfolio de Théodore Najman, étudiant en 2e année de Bachelor IA & Data à Aix Ynov Campus. Développement web en TypeScript, Node.js, React, Go et Python. À la recherche d'un stage ou d'une alternance.",
    body: home,
  },
  {
    key: "experiences",
    file: "experiences.html",
    label: "Expériences",
    title: `Expériences — ${name}`,
    description: "Expériences de Théodore Najman : jobs d'été et bénévolats.",
    body: experiencesPage,
  },
  {
    key: "projets",
    file: "projets.html",
    label: "Projets",
    title: `Projets — ${name}`,
    description: "Projets de Théodore Najman : projets Ynov sur GitHub et projets personnels.",
    body: projectsPage,
  },
  {
    key: "centre-interet",
    file: "centre-interet.html",
    label: "Centre d'intérêt",
    title: `Centre d'intérêt — ${name}`,
    description: "Centre d'intérêt de Théodore Najman : gardien de but au BVHC Peyrollais, statistiques HandStats.",
    body: interestPage,
  },
  {
    key: "services",
    file: "services.html",
    label: "Services",
    title: `Services — ${name}`,
    description: "Services et compétences de Théodore Najman, développeur web junior.",
    body: servicesPage,
  },
  {
    key: "contact",
    file: "contact.html",
    label: "Contact",
    title: `Contact — ${name}`,
    description: "Contacter Théodore Najman pour un stage ou une alternance en développement web.",
    body: contactPage,
  },
];
