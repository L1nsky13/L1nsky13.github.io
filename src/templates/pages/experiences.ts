import { education, experiences } from "../../data/profile.ts";
import { experienceItem, pageHead, tablist } from "../components.ts";
import { html } from "../html.ts";

const panel = (id: string, title: string, kind: "ete" | "benevolat") => html`
      <div id="panel-${id}" role="tabpanel" aria-labelledby="tab-${id}" class="panel" tabindex="0">
        <h2 class="visually-hidden">${title}</h2>
        <ol class="timeline">${experiences.filter((e) => e.kind === kind).map(experienceItem)}
        </ol>
      </div>`;

export const experiencesPage = () => html`
    <section class="section page-top" aria-labelledby="page-title">
      <div class="wrap">
    ${pageHead(
      "01 — Expériences",
      "Le terrain avant le code.",
      "Accueil du public, gestion de caisse, encadrement d'équipes : des expériences qui m'ont appris la rigueur, la réactivité et le travail en équipe.",
    )}
    ${tablist("Type d'expérience", [
      { id: "ete", label: "Jobs d'été" },
      { id: "benevolat", label: "Bénévolats" },
    ])}
    ${panel("ete", "Jobs d'été", "ete")}
    ${panel("benevolat", "Bénévolats", "benevolat")}

        <h2 class="subhead reveal">Formation</h2>
        <ul class="edu">
          ${education.map(
            (e) => html`<li class="edu__item reveal"><p class="edu__year">${e.period}</p><h3>${e.title}</h3><p>${e.school}</p></li>`,
          )}
        </ul>
      </div>
    </section>`;
