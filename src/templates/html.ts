/** Mini moteur de templates : tout ce qui est interpolé est échappé, sauf le HTML déjà sûr (SafeHtml). */
export class SafeHtml {
  constructor(readonly value: string) {}
  toString(): string {
    return this.value;
  }
}

type Interpolation = SafeHtml | string | number | boolean | null | undefined | Interpolation[];

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escape = (s: string): string => s.replace(/[&<>"']/g, (c) => ESCAPES[c]!);

const render = (v: Interpolation): string => {
  if (v === null || v === undefined || v === false) return "";
  if (Array.isArray(v)) return v.map(render).join("");
  if (v instanceof SafeHtml) return v.value;
  return escape(String(v));
};

export const html = (strings: TemplateStringsArray, ...values: Interpolation[]): SafeHtml =>
  new SafeHtml(strings.reduce((out, s, i) => out + s + (i < values.length ? render(values[i]!) : ""), ""));

/** Pour du HTML statique écrit à la main dans les données (icônes SVG). */
export const raw = (s: string): SafeHtml => new SafeHtml(s);
