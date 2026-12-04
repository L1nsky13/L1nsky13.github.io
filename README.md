# Portfolio — Théodore Najman

Portfolio en **TypeScript + Node.js**, en ligne sur https://l1nsky13.github.io/

## Comment ça marche
- `src/data/` : le contenu (expériences, projets, stats handball, services), typé en TypeScript.
- `src/templates/` : les pages, rendues en HTML par Node.js (`src/build.ts`). Tout le texte est échappé.
- `src/client/` : l'interactivité côté navigateur en TypeScript, compilée avec esbuild :
  onglets accessibles, recherche/filtres/tri des projets, données GitHub en direct,
  graphique des stats handball, compteurs animés, copie de l'e-mail.
- `public/` : CSS, images, favicon.
- `.github/workflows/deploy.yml` : à chaque push sur `main`, GitHub Actions vérifie les types,
  génère le site et le publie sur GitHub Pages.

## Commandes
```
npm install
npm run dev        # serveur Node.js sur http://localhost:5510, régénère à chaque modification
npm run build      # génère le site dans dist/
npm run typecheck  # vérifie les types
```

## Accessibilité
Conçu pour passer WAVE / axe sans erreur : contrastes AA, titres hiérarchisés, libellés de formulaire,
lien d'évitement, onglets ARIA au clavier, animations désactivées si « réduire les animations » est activé,
pause de l'animation du titre, graphique doublé d'un tableau de données.
