import { $, $$ } from "./dom.ts";

type Sort = "default" | "recent" | "updated" | "az";

/** Recherche, filtres par technologie et tri des projets Ynov — tout se passe dans le navigateur. */
export function initProjectFilters(): void {
  const form = $<HTMLFormElement>("[data-project-filters]");
  const grid = $("[data-project-grid]");
  const results = $("[data-results]");
  const empty = $("[data-empty]");
  if (!form || !grid || !results || !empty) return;

  const cards = $$<HTMLLIElement>(".card", grid);
  const search = $<HTMLInputElement>("#project-search", form)!;
  const sort = $<HTMLSelectElement>("#project-sort", form)!;
  const chips = $$<HTMLButtonElement>("[data-filter]", form);
  let filter = "all";

  const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const apply = () => {
    const q = normalize(search.value.trim());
    let shown = 0;
    for (const card of cards) {
      const okTech = filter === "all" || (card.dataset.tech ?? "").split(" ").includes(filter);
      const okText = !q || normalize(card.dataset.search ?? "").includes(q);
      const visible = okTech && okText;
      card.hidden = !visible;
      if (visible) {
        shown++;
        card.classList.add("visible");
      }
    }
    const order = [...cards].sort(compare(sort.value as Sort));
    grid.append(...order);
    results.textContent = `${shown} projet${shown > 1 ? "s" : ""} affiché${shown > 1 ? "s" : ""}`;
    empty.hidden = shown > 0;
  };

  const compare = (mode: Sort) => (a: HTMLElement, b: HTMLElement) => {
    switch (mode) {
      case "recent":
        return Number(b.dataset.year) - Number(a.dataset.year) || Number(a.dataset.index) - Number(b.dataset.index);
      case "updated":
        return (b.dataset.pushed ?? "").localeCompare(a.dataset.pushed ?? "");
      case "az":
        return ($("h3", a)?.textContent ?? "").localeCompare($("h3", b)?.textContent ?? "", "fr");
      default:
        return Number(a.dataset.index) - Number(b.dataset.index);
    }
  };

  form.addEventListener("submit", (e) => e.preventDefault());
  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter ?? "all";
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      apply();
    }),
  );
}
