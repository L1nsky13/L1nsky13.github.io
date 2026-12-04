import { services, skills, tools } from "../../data/services.ts";
import { icon, pageHead, tags } from "../components.ts";
import { html, raw } from "../html.ts";

export const servicesPage = () => html`
    <section class="section page-top" aria-labelledby="page-title">
      <div class="wrap">
    ${pageHead("04 — Services", "Ce que je peux apporter à votre équipe.", "En stage ou en alternance, je veux être utile dès les premières semaines.")}

        <h2 class="subhead reveal">Ce que je propose</h2>
        <ul class="services">
          ${services.map(
            (s) => html`<li class="service reveal">
            <div class="service__icon">${icon(raw(s.icon))}</div>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </li>`,
          )}
        </ul>

        <section class="skills reveal" aria-labelledby="skills-title">
          <h2 id="skills-title">Compétences</h2>
          <ul class="skills__grid">
            ${skills.map(
              (s) => html`<li class="skill">
              <h3>${s.name}</h3>
              <p>${s.detail}</p>
              <div class="meter" role="meter" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${s.level}" aria-label="Niveau en ${s.name}" aria-valuetext="${s.level} sur 5">
                <span style="--level:${s.level / 5}"></span>
              </div>
            </li>`,
            )}
          </ul>
          <h3 class="tools-title">Outils</h3>
          ${tags(tools, "Outils")}
        </section>
      </div>
    </section>`;
