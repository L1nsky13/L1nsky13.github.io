import { mailto, profile } from "../data/profile.ts";
import { html, type SafeHtml } from "./html.ts";

export type PageKey = "accueil" | "experiences" | "projets" | "centre-interet" | "services" | "contact";

export interface Page {
  key: PageKey;
  file: string;
  label: string;
  title: string;
  description: string;
  body: () => SafeHtml;
}

/** URL propre : "index.html" → "/", "projets.html" → "/projets" (GitHub Pages sert le .html tout seul). */
export const href = (file: string): string => (file === "index.html" ? "/" : `/${file.replace(/\.html$/, "")}`);

const navItems: { key: PageKey; file: string; label: string }[] = [
  { key: "experiences", file: "experiences.html", label: "Expériences" },
  { key: "projets", file: "projets.html", label: "Projets" },
  { key: "centre-interet", file: "centre-interet.html", label: "Centre d'intérêt" },
  { key: "services", file: "services.html", label: "Services" },
];

const current = (active: boolean) => (active ? html` aria-current="page"` : "");

export const layout = (page: Page, version: string): string =>
  html`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${page.title}</title>
  <meta name="description" content="${page.description}">
  <meta name="theme-color" content="#0e0f13">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${page.title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:image" content="${profile.siteUrl}images/theodore.jpg">
  <link rel="canonical" href="${profile.siteUrl.replace(/\/$/, "")}${href(page.file)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css?v=${version}">
  <script type="module" src="/assets/main.js?v=${version}"></script>
</head>
<body data-page="${page.key}">
  <a class="skip" href="#contenu">Aller au contenu principal</a>
  <div class="progress" aria-hidden="true"><span></span></div>

  <header class="nav">
    <div class="wrap nav__inner">
      <a href="/" class="brand"${current(page.key === "accueil")}>
        <span class="brand__mark" aria-hidden="true">TN</span>
        <span>Théodore Najman<span class="visually-hidden"> — accueil</span></span>
      </a>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu">
        <span class="nav__bars" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="visually-hidden">Menu</span>
      </button>
      <nav id="menu" class="nav__links" aria-label="Navigation principale">
        <ul>
          ${navItems.map((n) => html`<li><a href="${href(n.file)}"${current(n.key === page.key)}>${n.label}</a></li>`)}
          <li><a href="/contact" class="btn btn--small"${current(page.key === "contact")}>Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="contenu" tabindex="-1">
${page.body()}
  </main>

  <footer class="footer">
    <div class="wrap footer__inner">
      <p>© 2026 Théodore Najman · Site généré en TypeScript avec Node.js</p>
      <ul class="footer__links">
        <li><a href="${mailto()}">E-mail</a></li>
        <li><a href="${profile.githubUrl}">GitHub</a></li>
        <li><a href="${profile.linkedin}">LinkedIn</a></li>
      </ul>
    </div>
  </footer>
</body>
</html>
`.value;
