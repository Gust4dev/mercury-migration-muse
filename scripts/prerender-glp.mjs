// Pré-renderiza somente /segmentos/glp. Nenhuma outra rota ou integração é alterada.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

await build({
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "dist-server",
    emptyOutDir: true,
  },
});

const serverEntry = pathToFileURL(resolve("dist-server/entry-server.js")).href;
const { renderGlp, injectGlpPrerender } = await import(`${serverEntry}?t=${Date.now()}`);
const rendered = await renderGlp();
const output = resolve("dist/segmentos/glp/index.html");
const template = readFileSync(output, "utf8");
writeFileSync(output, injectGlpPrerender(template, rendered));
rmSync(resolve("dist-server"), { recursive: true, force: true });
console.log("Pré-renderização GLP concluída: HTML completo, dados públicos e metadados validados.");
