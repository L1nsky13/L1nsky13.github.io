import { mailto, profile } from "../../data/profile.ts";
import { html } from "../html.ts";

export const contactPage = () => html`
    <section class="section page-top contact" aria-labelledby="page-title">
      <div class="wrap contact__inner">
        <header class="reveal">
          <p class="kicker">05 — Contact</p>
          <h1 class="page-title" id="page-title">Un stage ou une alternance à pourvoir&nbsp;?</h1>
          <p class="section__sub">Je suis basé près d'Aix-en-Provence et disponible pour un stage ou une alternance en développement web. Écrivez-moi, je réponds vite.</p>
        </header>
        <div class="contact__actions reveal">
          <a class="btn btn--big" href="${mailto()}">${profile.email}</a>
          <button type="button" class="btn btn--ghost" data-copy="${profile.email}">Copier l'adresse</button>
        </div>
        <p class="copy-status" role="status" data-copy-status></p>
        <ul class="socials reveal" aria-label="Mes autres profils">
          <li><a href="${profile.githubUrl}">GitHub</a></li>
          <li><a href="${profile.linkedin}">LinkedIn</a></li>
          <li><a href="${profile.tiktok}">TikTok</a></li>
        </ul>
      </div>
    </section>`;
