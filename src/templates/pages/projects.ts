import { profile } from "../../data/profile.ts";
import { personalProjects, techLabels, ynovProjects } from "../../data/projects.ts";
import type { Tech } from "../../types.ts";
import { pageHead, projectCard, tablist } from "../components.ts";
import { html } from "../html.ts";

export const projectsPage = () => html`
    <section class="section page-top section--alt" aria-labelledby="page-title">
      <div class="wrap">
    ${pageHead(
      "02 — Projets",
      "Ce que j'ai construit.",
      "Les projets de cours d'Ynov, tous en ligne sur GitHub, et les projets que je mène à côté, pour des clubs et pour le plaisir.",
    )}
    ${tablist("Type de projet", [
      { id: "ynov", label: `Ynov (${ynovProjects.length})` },
      { id: "perso", label: `Personnel (${personalProjects.length})` },
    ])}

      <div id="panel-ynov" role="tabpanel" aria-labelledby="tab-ynov" class="panel">
        <h2 class="visually-hidden">Projets Ynov</h2>
        <form class="toolbar" role="search" aria-label="Rechercher et filtrer les projets Ynov" data-project-filters>
          <div class="field">
            <label for="project-search">Rechercher</label>
            <input id="project-search" type="search" name="q" placeholder="ex. React, API, Go…" autocomplete="off">
          </div>
          <fieldset class="chips">
            <legend>Technologie</legend>
            <button type="button" class="chip" aria-pressed="true" data-filter="all">Toutes</button>
            ${(Object.keys(techLabels) as Tech[]).map(
              (t) => html`<button type="button" class="chip" aria-pressed="false" data-filter="${t}">${techLabels[t]}</button>`,
            )}
          </fieldset>
          <div class="field">
            <label for="project-sort">Trier par</label>
            <select id="project-sort" name="sort">
              <option value="default">Sélection</option>
              <option value="recent">Plus récents</option>
              <option value="updated">Dernière mise à jour GitHub</option>
              <option value="az">Ordre alphabétique</option>
            </select>
          </div>
        </form>
        <p class="results" role="status" data-results>${ynovProjects.length} projets affichés</p>
        <ul class="grid" data-project-grid>${ynovProjects.map(projectCard)}
        </ul>
        <p class="empty" hidden data-empty>Aucun projet ne correspond à cette recherche.</p>
        <p class="more"><a class="btn btn--ghost" href="${profile.githubUrl}">Tout voir sur GitHub</a></p>
      </div>

      <div id="panel-perso" role="tabpanel" aria-labelledby="tab-perso" class="panel">
        <h2 class="visually-hidden">Projets personnels</h2>
        <ul class="grid grid--perso">${personalProjects.map(projectCard)}
        </ul>
      </div>
      </div>
    </section>`;
