/**
 * Génère le site statique dans dist/ :
 *  - chaque page est rendue en HTML par Node.js à partir des données typées (src/data) ;
 *  - le code client (src/client) est compilé de TypeScript en JavaScript avec esbuild ;
 *  - les fichiers de public/ sont copiés tels quels.
 */
import { build as esbuild } from "esbuild";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { pages } from "./pages.ts";
import { layout } from "./templates/layout.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

export async function build({ quiet = false } = {}): Promise<void> {
  const started = performance.now();
  const version = Date.now().toString(36);

  await rm(dist, { recursive: true, force: true });
  await mkdir(join(dist, "assets"), { recursive: true });
  await cp(join(root, "public"), dist, { recursive: true });

  await esbuild({
    entryPoints: [join(root, "src/client/main.ts")],
    outfile: join(dist, "assets/main.js"),
    bundle: true,
    format: "esm",
    target: "es2020",
    minify: true,
    sourcemap: true,
    logLevel: "warning",
  });

  for (const page of pages) {
    await writeFile(join(dist, page.file), layout(page, version), "utf8");
  }
  await writeFile(join(dist, ".nojekyll"), "");

  if (!quiet) console.log(`✔ ${pages.length} pages générées dans dist/ en ${Math.round(performance.now() - started)} ms`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  build().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
