import type { Season } from "../types.ts";
import { $, $$ } from "./dom.ts";

type Metric = "saves" | "matches" | "avg";

const metrics: Record<Metric, { label: string; value: (s: Season) => number; format: (n: number) => string }> = {
  saves: { label: "arrêts", value: (s) => s.saves, format: (n) => String(n) },
  matches: { label: "matchs joués", value: (s) => s.matches, format: (n) => String(n) },
  avg: {
    label: "arrêts par match",
    value: (s) => s.saves / s.matches,
    format: (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
  },
};

const SVG = "http://www.w3.org/2000/svg";
const svgEl = (tag: string, attrs: Record<string, string | number>) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
};

/**
 * Graphique en barres dessiné en SVG. Il a un rôle « img » et un résumé textuel ;
 * le tableau juste en dessous contient toutes les valeurs pour les lecteurs d'écran.
 */
export function initChart(): void {
  const host = $("[data-chart]");
  if (!host) return;
  const seasons = JSON.parse(host.dataset.seasons ?? "[]") as Season[];
  const buttons = $$<HTMLButtonElement>("[data-metric]");

  const W = 560, H = 260, pad = { t: 28, r: 8, b: 34, l: 8 };
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", class: "chart__svg" });
  const title = svgEl("title", { id: "chart-desc" });
  svg.append(title);
  const grad = svgEl("linearGradient", { id: "barGrad", x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.append(svgEl("stop", { offset: "0%", "stop-color": "#ffd21f" }), svgEl("stop", { offset: "100%", "stop-color": "#f8880c" }));
  const defs = svgEl("defs", {});
  defs.append(grad);
  svg.append(defs);

  const slot = (W - pad.l - pad.r) / seasons.length;
  const bw = Math.min(56, slot * 0.6);
  const bars = seasons.map((s, i) => {
    const x = pad.l + slot * i + (slot - bw) / 2;
    const rect = svgEl("rect", { x, width: bw, rx: 8, y: H - pad.b, height: 0, fill: "url(#barGrad)", class: "chart__bar" });
    const val = svgEl("text", { x: x + bw / 2, y: H - pad.b - 8, class: "chart__val", "text-anchor": "middle" });
    const lab = svgEl("text", { x: x + bw / 2, y: H - 10, class: "chart__lab", "text-anchor": "middle" });
    lab.textContent = s.season;
    svg.append(rect, val, lab);
    return { rect, val };
  });
  svg.append(svgEl("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b, class: "chart__axis" }));
  host.append(svg);

  const describe = (metric: Metric) => {
    const m = metrics[metric];
    const values = seasons.map(m.value);
    const max = Math.max(...values);
    const best = values.indexOf(max);
    const summary = `Graphique en barres des ${m.label} par saison, de ${seasons[0]!.season} à ${seasons.at(-1)!.season}. Record : ${m.format(max)} ${m.label} en ${seasons[best]!.season}.`;
    title.textContent = summary;
    svg.setAttribute("aria-label", summary);
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.metric === metric)));
  };
  describe("saves");

  const draw = (metric: Metric) => {
    const m = metrics[metric];
    const values = seasons.map(m.value);
    const max = Math.max(...values);
    values.forEach((v, i) => {
      const h = (v / max) * (H - pad.t - pad.b);
      bars[i]!.rect.setAttribute("height", String(h));
      bars[i]!.rect.setAttribute("y", String(H - pad.b - h));
      bars[i]!.val.setAttribute("y", String(H - pad.b - h - 8));
      bars[i]!.val.textContent = m.format(v);
    });
    describe(metric);
  };

  buttons.forEach((b) => b.addEventListener("click", () => draw(b.dataset.metric as Metric)));
  // Première animation quand le graphique devient visible.
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      requestAnimationFrame(() => draw("saves"));
      io.disconnect();
    }
  });
  io.observe(host);
}
