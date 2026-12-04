import { $, $$, el } from "./dom.ts";

export interface Repo {
  name: string;
  full_name: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
}

const CACHE_KEY = "gh-repos-v1";
const TTL = 30 * 60 * 1000;

let pending: Promise<Repo[]> | undefined;

/** Dépôts publics de l'utilisateur, mis en cache 30 min (l'API publique limite à 60 requêtes/heure). */
export function fetchRepos(user: string): Promise<Repo[]> {
  pending ??= (async () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null") as { at: number; repos: Repo[] } | null;
      if (cached && Date.now() - cached.at < TTL) return cached.repos;
    } catch {
      /* stockage indisponible : on ignore */
    }
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos = (await res.json()) as Repo[];
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }));
    } catch {
      /* ignore */
    }
    return repos;
  })();
  return pending;
}

const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
export const relative = (iso: string): string => {
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (Math.abs(days) < 1) return "aujourd'hui";
  if (Math.abs(days) < 31) return rtf.format(days, "day");
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), "month");
  return rtf.format(Math.round(days / 365), "year");
};

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Go: "#00add8",
  HTML: "#e34c26",
  CSS: "#7d5bd6",
  PHP: "#8892bf",
  Python: "#3572a5",
};

/** Bloc « Sur quoi je travaille » de l'accueil. */
export async function initActivity(): Promise<void> {
  const box = $("[data-github-activity]");
  if (!box) return;
  try {
    const repos = (await fetchRepos(box.dataset.user ?? "")).filter((r) => !r.fork).slice(0, 4);
    const list = el(
      "ul",
      { className: "activity__list" },
      repos.map((r) =>
        el("li", { className: "activity__item" }, [
          el("a", { className: "activity__name", text: r.name.replace(/[_-]/g, " "), attrs: { href: r.html_url } }),
          el("p", { className: "activity__meta" }, [
            el("span", {
              className: "lang-dot",
              attrs: { style: `--c:${langColors[r.language ?? ""] ?? "#9ca3af"}`, "aria-hidden": "true" },
            }),
            document.createTextNode(`${r.language ?? "Code"} · mis à jour ${relative(r.pushed_at)}`),
          ]),
        ]),
      ),
    );
    box.replaceChildren(list);
  } catch {
    // Le texte de repli (avec le lien vers GitHub) reste affiché.
  } finally {
    box.setAttribute("aria-busy", "false");
  }
}

/** Ajoute sur chaque carte projet la date de dernière mise à jour et le langage principal, en direct. */
export async function initRepoBadges(user: string): Promise<Map<string, Repo>> {
  const byName = new Map<string, Repo>();
  const slots = $$("[data-repo]");
  if (!slots.length) return byName;
  try {
    for (const r of await fetchRepos(user)) byName.set(r.full_name.toLowerCase(), r);
    slots.forEach((slot) => {
      const repo = byName.get((slot.dataset.repo ?? "").toLowerCase());
      if (!repo) return;
      slot.replaceChildren(
        el("span", {
          className: "lang-dot",
          attrs: { style: `--c:${langColors[repo.language ?? ""] ?? "#9ca3af"}`, "aria-hidden": "true" },
        }),
        document.createTextNode(`${repo.language ?? "Code"} · mis à jour ${relative(repo.pushed_at)}`),
      );
      slot.closest<HTMLElement>(".card")?.setAttribute("data-pushed", repo.pushed_at);
    });
  } catch {
    /* pas d'infos en direct : les cartes restent complètes sans elles */
  }
  return byName;
}
