import { $, $$, reducedMotion } from "./dom.ts";

/** Menu mobile : bouton accessible, fermeture avec Échap et au clic sur un lien. */
export function initNav(): void {
  const toggle = $<HTMLButtonElement>(".nav__toggle");
  const menu = $("#menu");
  const nav = $(".nav");
  if (!toggle || !menu || !nav) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));

  const bar = $(".progress span");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** Apparition progressive des blocs au défilement. */
export function initReveal(): void {
  const items = $$(".reveal");
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );
  // Ce qui est déjà à l'écran au chargement s'affiche tout de suite (pas d'écran vide en attendant l'animation).
  items.forEach((i) => {
    if (i.getBoundingClientRect().top < window.innerHeight && !i.closest("[hidden]")) i.classList.add("visible");
    else io.observe(i);
  });
}

/** Onglets conformes au motif ARIA « Tabs » (flèches, Début, Fin). */
export function initTabs(): void {
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$<HTMLButtonElement>('[role="tab"]', list);
    const select = (tab: HTMLButtonElement, focus = false, updateHash = true) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
        if (panel) {
          panel.hidden = !on;
          if (on) $$(".reveal", panel).forEach((r) => r.classList.add("visible"));
        }
      });
      if (focus) tab.focus();
      if (updateHash) history.replaceState(null, "", `#${tab.id.replace("tab-", "")}`);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const next =
          e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length]
          : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length]
          : e.key === "Home" ? tabs[0]
          : e.key === "End" ? tabs[tabs.length - 1]
          : undefined;
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
    const fromHash = tabs.find((t) => t.id === `tab-${location.hash.slice(1)}`);
    select(fromHash ?? tabs[0]!, false, false);
  });
}

/** Compteurs animés (le vrai nombre est déjà dans le HTML pour les lecteurs d'écran et sans JS). */
export function initCounters(): void {
  if (reducedMotion()) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const node = e.target as HTMLElement;
        const end = Number(node.dataset.count);
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1400, 1);
          node.textContent = String(Math.round(end * (1 - (1 - p) ** 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(node);
      }),
    { threshold: 0.6 },
  );
  $$("[data-count]").forEach((c) => io.observe(c));
}

/**
 * Texte qui défile dans le titre d'accueil (masqué aux lecteurs d'écran, qui lisent la version fixe).
 * Un bouton permet de mettre l'animation en pause (critère WCAG 2.2.2).
 */
export function initRotator(): void {
  const node = $(".rotator");
  const btn = $<HTMLButtonElement>("[data-rotator-toggle]");
  if (!node || reducedMotion()) return;
  const roles = JSON.parse(node.dataset.roles ?? "[]") as string[];
  let i = 0;
  let paused = false;
  if (btn) {
    btn.hidden = false;
    btn.addEventListener("click", () => {
      paused = !paused;
      btn.setAttribute("aria-pressed", String(paused));
      btn.querySelector(".visually-hidden")!.textContent = paused ? "Relancer l'animation du titre" : "Mettre en pause l'animation du titre";
      btn.classList.toggle("is-paused", paused);
    });
  }
  setInterval(() => {
    if (paused || document.hidden) return;
    i = (i + 1) % roles.length;
    node.classList.add("out");
    setTimeout(() => {
      node.textContent = roles[i]!;
      node.classList.remove("out");
    }, 350);
  }, 3200);
}

/** Légère inclinaison 3D de la photo qui suit la souris. */
export function initTilt(): void {
  const frame = $("[data-tilt]");
  if (!frame || reducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
  frame.addEventListener("pointermove", (e) => {
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  frame.addEventListener("pointerleave", () => (frame.style.transform = ""));
}

/** Bouton « Copier l'adresse » avec retour annoncé aux lecteurs d'écran. */
export function initCopy(): void {
  const btn = $<HTMLButtonElement>("[data-copy]");
  const status = $("[data-copy-status]");
  if (!btn || !status) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
      status.textContent = "Adresse e-mail copiée dans le presse-papiers.";
    } catch {
      status.textContent = `Copie impossible : l'adresse est ${btn.dataset.copy}.`;
    }
    setTimeout(() => (status.textContent = ""), 4000);
  });
}
