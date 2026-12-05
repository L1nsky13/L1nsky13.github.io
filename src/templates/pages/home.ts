import { mailto, profile } from "../../data/profile.ts";
import { personalProjects, ynovProjects } from "../../data/projects.ts";
import { html } from "../html.ts";
import { href } from "../layout.ts";

const explore = [
  { n: "01", file: "experiences.html", title: "Expériences", text: "Jobs d'été et bénévolats : accueil, caisse, service, coaching." },
  { n: "02", file: "projets.html", title: "Projets", text: "Les projets Ynov sur GitHub et mes projets personnels." },
  { n: "03", file: "centre-interet.html", title: "Centre d'intérêt", text: "Gardien de but au BVHC Peyrollais : mes stats HandStats." },
  { n: "04", file: "services.html", title: "Services", text: "Ce que je peux apporter à votre équipe, et mes compétences." },
  { n: "05", file: "contact.html", title: "Contact", text: "Un stage ou une alternance à pourvoir ? Écrivez-moi." },
];

export const home = () => html`
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="wrap hero__grid">
        <div class="hero__text reveal">
          <p class="status"><span class="dot" aria-hidden="true"></span> Disponible pour un stage ou une alternance</p>
          <h1 id="hero-title">Je code des sites web,<br>
            <span class="rotator" aria-hidden="true" data-roles="${JSON.stringify(profile.roles)}">${profile.roles[0]}</span><span class="visually-hidden">${profile.roles[0]}</span>
          </h1>
          <button type="button" class="rotator-toggle" data-rotator-toggle aria-pressed="false" hidden>
            <span class="rotator-toggle__icon" aria-hidden="true"></span><span class="visually-hidden">Mettre en pause l'animation du titre</span>
          </button>
          <p class="lead">Étudiant en <strong>2e année de Bachelor, filière IA &amp; Data</strong>, à ${profile.school}. Je construis des sites dynamiques en TypeScript, Node.js, React et Go, et je me spécialise maintenant dans la donnée et l'intelligence artificielle.</p>
          <div class="hero__cta">
            <a class="btn" href="${mailto()}">Me proposer un stage</a>
            <a class="btn btn--ghost" href="/projets">Voir mes projets</a>
          </div>
          <ul class="stack" aria-label="Technologies que j'utilise">
            ${profile.stack.map((s) => html`<li>${s}</li>`)}
          </ul>
        </div>
        <div class="hero__photo reveal">
          <div class="photo-frame" data-tilt>
            <img src="/images/theodore.jpg" alt="Théodore Najman, souriant, bras croisés, devant le mur Aix Ynov Campus" width="1336" height="2000" fetchpriority="high">
          </div>
          <p class="badge badge--tl"><strong>${ynovProjects.length + personalProjects.length}</strong> projets</p>
          <p class="badge badge--br"><strong>B2</strong> IA &amp; Data</p>
        </div>
      </div>
      <div class="wrap">
        <dl class="facts reveal">
          <div><dt>Formation</dt><dd>Bachelor IA &amp; Data</dd></div>
          <div><dt>Projets Ynov</dt><dd><span data-count="${ynovProjects.length}">${ynovProjects.length}</span> sur GitHub</dd></div>
          <div><dt>Projets perso</dt><dd>2 maquettes de clubs, 1 compte IA</dd></div>
          <div><dt>Langues</dt><dd>${profile.languages}</dd></div>
        </dl>
      </div>
    </section>

    <section class="section" aria-labelledby="explore-title">
      <div class="wrap">
        <header class="section__head reveal">
          <p class="kicker">Découvrir</p>
          <h2 id="explore-title">Mon parcours en cinq pages.</h2>
        </header>
        <ul class="explore">
          ${explore.map(
            (e, i) => html`<li class="reveal"><a class="explore__card${i === 4 ? " explore__card--accent" : ""}" href="${href(e.file)}">
            <span class="explore__num" aria-hidden="true">${e.n}</span>
            <h3>${e.title}</h3>
            <p>${e.text}</p>
            <span class="explore__go" aria-hidden="true">Voir →</span>
          </a></li>`,
          )}
        </ul>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="activity-title">
      <div class="wrap">
        <header class="section__head reveal">
          <p class="kicker">En direct de GitHub</p>
          <h2 id="activity-title">Sur quoi je travaille en ce moment.</h2>
          <p class="section__sub">Mes derniers dépôts mis à jour, chargés en direct depuis l'API GitHub.</p>
        </header>
        <div class="activity reveal" data-github-activity data-user="${profile.github}" aria-live="polite" aria-busy="true">
          <p class="activity__fallback">Chargement de l'activité… Si rien ne s'affiche, retrouvez tous mes dépôts sur <a href="${profile.githubUrl}">mon profil GitHub</a>.</p>
        </div>
      </div>
    </section>`;
