import type { Experience, Project } from "../types.ts";
import { html, type SafeHtml } from "./html.ts";

export const pageHead = (kicker: string, title: string, sub: string, extraClass = ""): SafeHtml => html`
    <header class="page-head ${extraClass} reveal">
      <p class="kicker">${kicker}</p>
      <h1 class="page-title" id="page-title">${title}</h1>
      <p class="section__sub">${sub}</p>
    </header>`;

export const tags = (items: readonly string[], label = "Compétences"): SafeHtml =>
  items.length ? html`<ul class="tags" aria-label="${label}">${items.map((t) => html`<li>${t}</li>`)}</ul>` : html``;

export const experienceItem = (e: Experience): SafeHtml => html`
          <li class="tl-item reveal">
            <p class="tl-date">${e.period}</p>
            <h3>${e.title}</h3>
            <p class="tl-org">${e.org}</p>
            <ul class="tl-missions">${e.missions.map((m) => html`<li>${m}</li>`)}</ul>
            ${tags(e.skills, `Compétences développées : ${e.title}`)}
          </li>`;

export const projectCard = (p: Project, idx: number): SafeHtml => {
  const repoUrl = p.repo ? `https://github.com/${p.repo}` : undefined;
  const links = [...(repoUrl ? [{ label: `Voir le dépôt GitHub de ${p.title}`, href: repoUrl }] : []), ...(p.links ?? [])];
  return html`
          <li class="card reveal" data-tech="${p.tech.join(" ")}" data-year="${p.year}" data-index="${idx}"
              data-search="${[p.title, p.description, ...p.tags].join(" ").toLowerCase()}">
            <article aria-labelledby="proj-${slug(p.title)}">
              ${p.screenshot
                ? html`<figure class="card__shot">
                <img src="/images/projets/${p.screenshot}.jpg" alt="Aperçu de la page d'accueil : ${p.title}" width="960" height="600" loading="lazy" decoding="async">
              </figure>`
                : html`<div class="card__visual ${p.visual}" aria-hidden="true"><span>${p.visualText}</span></div>`}
              <div class="card__body">
                <p class="card__meta">${p.meta} · ${p.year}</p>
                <h3 id="proj-${slug(p.title)}">${p.title}</h3>
                <p>${p.description}</p>
                ${tags(p.tags, `Technologies : ${p.title}`)}
                ${p.repo ? html`<p class="card__live" data-repo="${p.repo}" aria-live="polite"></p>` : ""}
                ${links.length
                  ? html`<ul class="links">${links.map(
                      (l) => html`<li><a class="link" href="${l.href}">${shortLabel(l.label)}<span class="visually-hidden">${restLabel(l.label)}</span><span aria-hidden="true"> →</span></a></li>`,
                    )}</ul>`
                  : ""}
              </div>
            </article>
          </li>`;
};

/** « Voir le dépôt GitHub de X » → partie visible « Voir le dépôt », le reste n'est lu que par les lecteurs d'écran. */
const SPLITS = ["Voir le dépôt", "Dépôt front", "Dépôt back", "Voir le compte"];
const shortLabel = (l: string) => SPLITS.find((s) => l.startsWith(s)) ?? l;
const restLabel = (l: string) => {
  const s = SPLITS.find((p) => l.startsWith(p));
  return s ? l.slice(s.length) : "";
};

export const slug = (s: string): string =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const tablist = (label: string, tabs: { id: string; label: string }[]): SafeHtml => html`
      <div class="tabs reveal" role="tablist" aria-label="${label}">
        ${tabs.map(
          (t, i) =>
            html`<button type="button" role="tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0 ? "true" : "false"}" class="tab${i === 0 ? " is-active" : ""}">${t.label}</button>`,
        )}
      </div>`;

export const icon = (paths: SafeHtml): SafeHtml =>
  html`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
