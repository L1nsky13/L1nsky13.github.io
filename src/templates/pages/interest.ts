import { handstatsUrl, lastMatches, player, seasons, statsDate, totals } from "../../data/handball.ts";
import { pageHead } from "../components.ts";
import { html } from "../html.ts";

const fr = (n: number, digits = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const resultLabel = { V: "Victoire", N: "Nul", D: "Défaite" } as const;

export const interestPage = () => html`
    <section class="section page-top hb" aria-labelledby="page-title">
      <div class="wrap">
    ${pageHead(
      "03 — Centre d'intérêt",
      "Gardien de but au BVHC Peyrollais.",
      `Le handball, c'est ma deuxième équipe. Numéro ${player.number}, ${player.height}, gardien en ${player.level}. Dans la cage, on apprend à analyser vite, à rester calme sous pression et à remobiliser le groupe après chaque but encaissé.`,
      "page-head--hb",
    )}

        <dl class="hb-stats reveal">
          <div class="hb-stat"><dt>Arrêts</dt><dd data-count="${totals.saves}">${totals.saves}</dd></div>
          <div class="hb-stat"><dt>Matchs joués</dt><dd data-count="${totals.matches}">${totals.matches}</dd></div>
          <div class="hb-stat"><dt>Arrêts par match</dt><dd>${fr(totals.savesPerMatch, 1)}</dd></div>
          <div class="hb-stat"><dt>Saisons</dt><dd data-count="${totals.seasons}">${totals.seasons}</dd></div>
        </dl>

        <div class="hb-grid">
          <section class="hb-card reveal" aria-labelledby="chart-title">
            <h2 id="chart-title">Progression saison par saison</h2>
            <div class="chart-controls" role="group" aria-label="Statistique affichée dans le graphique">
              <button type="button" class="chip chip--hb" aria-pressed="true" data-metric="saves">Arrêts</button>
              <button type="button" class="chip chip--hb" aria-pressed="false" data-metric="matches">Matchs</button>
              <button type="button" class="chip chip--hb" aria-pressed="false" data-metric="avg">Arrêts / match</button>
            </div>
            <div class="chart" data-chart data-seasons="${JSON.stringify(seasons)}"></div>
            <div class="table-wrap" tabindex="0" role="region" aria-labelledby="season-caption">
              <table class="hb-table">
                <caption id="season-caption">Statistiques détaillées par saison</caption>
                <thead><tr><th scope="col">Saison</th><th scope="col">Équipe</th><th scope="col">Matchs</th><th scope="col">Arrêts</th><th scope="col">Bilan</th></tr></thead>
                <tbody>
                  ${[...seasons].reverse().map(
                    (s) => html`<tr><th scope="row">${s.season}</th><td>${s.team}</td><td>${s.matches}</td><td>${s.saves}</td><td><abbr title="${s.wins} victoires, ${s.draws} nuls, ${s.losses} défaites">${s.wins}V ${s.draws}N ${s.losses}D</abbr></td></tr>`,
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section class="hb-card reveal" aria-labelledby="matches-title">
            <h2 id="matches-title">Derniers matchs</h2>
            <p class="hb-card__sub">Pré-Nationale masculine, saison 2026-27</p>
            <div class="table-wrap" tabindex="0" role="region" aria-labelledby="matches-caption">
              <table class="matches">
                <caption id="matches-caption" class="visually-hidden">Mes 9 derniers matchs : score, résultat et nombre d'arrêts</caption>
                <thead><tr><th scope="col">Date</th><th scope="col">Rencontre</th><th scope="col">Score</th><th scope="col">Arrêts</th></tr></thead>
                <tbody>
                  ${lastMatches.map(
                    (m) => html`<tr>
                    <td class="m-date">${m.date.slice(0, 5)}</td>
                    <td>${m.home} — ${m.away}</td>
                    <td><span class="m-score m-score--${m.result}">${m.score}<span class="visually-hidden"> (${resultLabel[m.result]})</span><span class="m-res" aria-hidden="true">${m.result}</span></span></td>
                    <td class="m-saves${m.saves === Math.max(...lastMatches.map((x) => x.saves)) ? " best" : ""}">${m.saves}</td>
                  </tr>`,
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div class="hb-foot reveal">
          <ul class="hb-profile" aria-label="Profil de joueur">
            <li><b>Poste</b> ${player.position}</li>
            <li><b>Numéro</b> ${player.number}</li>
            <li><b>Taille</b> ${player.height}</li>
            <li><b>Bilan</b> ${totals.wins} V · ${totals.draws} N · ${totals.losses} D</li>
            <li><b>Coaching</b> U7 et gardiens U18</li>
          </ul>
          <a class="btn btn--hb" href="${handstatsUrl}">Voir mes stats sur HandStats</a>
        </div>
        <p class="hb-source">Statistiques issues de HandStats, au ${statsDate}.</p>
      </div>
    </section>`;
