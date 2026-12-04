import type { Match, Season } from "../types.ts";

export const handstatsUrl = "https://handstats.fr/players/6313067100971";
export const statsDate = "4 décembre 2026";

export const player = {
  club: "BVHC Peyrollais",
  position: "Gardien",
  number: 36,
  height: "1,94 m",
  level: "Pré-Nationale masculine",
};

export const seasons: Season[] = [
  { season: "2021-22", team: "BVHC Peyrollais", matches: 8, saves: 74, wins: 4, draws: 1, losses: 3 },
  { season: "2022-23", team: "Pertuis Peyrolles Provence Luberon", matches: 18, saves: 138, wins: 12, draws: 1, losses: 5 },
  { season: "2023-24", team: "BVHC Peyrollais", matches: 14, saves: 56, wins: 6, draws: 2, losses: 6 },
  { season: "2024-25", team: "BVHC Peyrollais", matches: 17, saves: 87, wins: 5, draws: 1, losses: 11 },
  { season: "2025-26", team: "BVHC Peyrollais", matches: 23, saves: 204, wins: 10, draws: 1, losses: 12 },
  { season: "2026-27", team: "BVHC Peyrollais", matches: 12, saves: 133, wins: 4, draws: 0, losses: 8 },
];

export const lastMatches: Match[] = [
  { date: "28/11/2026", home: "Peyrolles", away: "Provence Aix UC", score: "26-29", result: "D", saves: 9 },
  { date: "21/11/2026", home: "Peyrolles", away: "Digne-les-Bains", score: "33-27", result: "V", saves: 10 },
  { date: "14/11/2026", home: "Rognac Velaux", away: "Peyrolles", score: "33-27", result: "D", saves: 4 },
  { date: "07/11/2026", home: "Peyrolles", away: "Saint-Martin", score: "30-35", result: "D", saves: 6 },
  { date: "31/10/2026", home: "Châteauneuf", away: "Peyrolles", score: "41-33", result: "D", saves: 13 },
  { date: "17/10/2026", home: "Éguilles", away: "Peyrolles", score: "27-30", result: "V", saves: 15 },
  { date: "10/10/2026", home: "Peyrolles", away: "Côte Bleue", score: "25-17", result: "V", saves: 8 },
  { date: "03/10/2026", home: "Peyrolles", away: "Bollène", score: "33-21", result: "V", saves: 13 },
  { date: "19/09/2026", home: "Peyrolles", away: "Carpentras", score: "28-37", result: "D", saves: 19 },
];

/** Totaux calculés à partir des saisons, pour ne jamais avoir de chiffres incohérents. */
export const totals = (() => {
  const t = seasons.reduce(
    (acc, s) => ({
      matches: acc.matches + s.matches,
      saves: acc.saves + s.saves,
      wins: acc.wins + s.wins,
      draws: acc.draws + s.draws,
      losses: acc.losses + s.losses,
    }),
    { matches: 0, saves: 0, wins: 0, draws: 0, losses: 0 },
  );
  return { ...t, seasons: seasons.length, savesPerMatch: t.saves / t.matches };
})();
