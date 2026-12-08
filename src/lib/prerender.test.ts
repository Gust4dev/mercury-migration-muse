import { describe, expect, it } from "vitest";
import { injectGlpPrerender, isGlpPrerenderPath, readPrerenderState, serializePrerenderState } from "./prerender";

describe("pré-renderização exclusiva da Mercury GLP", () => {
  it("reconhece somente a rota GLP, com ou sem barra final", () => {
    expect(isGlpPrerenderPath("/segmentos/glp")).toBe(true);
    expect(isGlpPrerenderPath("/segmentos/glp/")).toBe(true);
    expect(isGlpPrerenderPath("/segmentos/farma")).toBe(false);
    expect(isGlpPrerenderPath("/admin")).toBe(false);
    expect(isGlpPrerenderPath("/loja")).toBe(false);
  });

  it("impede fechamento de script e injeção no estado serializado", () => {
    const malicious = { description: '</script><script>window.injected=true</script>&\u2028' };
    const serialized = serializePrerenderState(malicious);
    expect(serialized).not.toContain("</script>");
    expect(serialized).not.toContain("<script>");
    expect(serialized).toContain("\\u003c/script\\u003e");
    expect(JSON.parse(serialized)).toEqual(malicious);
  });

  it("lê o estado JSON não executável sem alterar seu conteúdo", () => {
    document.body.innerHTML = '<script id="glp-dehydrated-state" type="application/json">{"queries":[{"queryKey":["pública"]}]}</script>';
    expect(readPrerenderState(document)).toEqual({ queries: [{ queryKey: ["pública"] }] });
  });

  it("falha em vez de publicar uma página sem o conteúdo essencial", () => {
    expect(() => injectGlpPrerender('<html><head></head><body><div id="root"></div></body></html>', {
      body: "<main></main>",
      head: '<title data-rh="true">Marketing para Revendas de Gás e GLP | Mercury</title><link rel="canonical" href="https://mercurygestora.com.br/segmentos/glp">',
      serializedState: "{}",
    })).toThrow(/incompleta/);
  });
});
