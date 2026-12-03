import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { absoluteUrl, breadcrumb, isPrivatePath, jsonLdGraph, organization, productSchema, serializeJsonLd, serviceSchema } from "./seo";

describe("SEO: regras de indexação", () => {
  it.each(["/admin", "/admin/produtos", "/api/seo/indexnow", "/loja/conta", "/loja/carrinho", "/loja/checkout", "/loja/pedido", "/r/campanha"])("não indexa %s", (path) => {
    expect(isPrivatePath(path)).toBe(true);
  });
  it.each(["/", "/segmentos/glp", "/segmentos/farma", "/segmentos/auto", "/solucoes/automacao", "/loja", "/loja/produto/placa", "/comunidade", "/tecnologia"])("mantém %s público", (path) => {
    expect(isPrivatePath(path)).toBe(false);
  });
  it("não confunde prefixos parecidos com áreas privadas", () => {
    expect(isPrivatePath("/administracao-publica")).toBe(false);
    expect(isPrivatePath("/loja/pedidos-personalizados")).toBe(false);
  });
});

describe("SEO: dados factuais", () => {
  it('mantém uma definição institucional consistente no HTML inicial', () => {
    const html = readFileSync('index.html', 'utf8');
    const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const organizations = entities.filter(entity => entity['@type'] === 'Organization');
    expect(organizations).toEqual([organization]);
  });
  const product = { id: "p1", name: "Placa NFC", slug: "placa-nfc", stock: 0, made_to_order: false };
  it("não declara estoque inexistente", () => {
    expect(productSchema(product, 59.9, []).offers.availability).toBe("https://schema.org/OutOfStock");
    expect(productSchema({ ...product, stock: 3 }, 59.9, []).offers.availability).toBe("https://schema.org/InStock");
  });
  it("distingue produção sob encomenda de estoque", () => {
    expect(productSchema({ ...product, made_to_order: true }, 59.9, []).offers.availability).toBe("https://schema.org/MadeToOrder");
  });
  it("usa o preço visível informado, sem inventar descontos ou avaliações", () => {
    const schema = productSchema(product, 49.5, []);
    expect(schema.offers.price).toBe("49.50");
    expect(schema.offers.priceCurrency).toBe("BRL");
    expect(schema).not.toHaveProperty("aggregateRating");
  });
  it("mantém alcance nacional dos serviços", () => {
    expect(serviceSchema("Automação", "Atendimento", "/solucoes/automacao").areaServed).toEqual({ "@type": "Country", name: "Brasil" });
  });
  it("resolve URLs individuais no domínio oficial", () => {
    expect(absoluteUrl("/segmentos/glp")).toBe("https://mercurygestora.com.br/segmentos/glp");
  });
  it("escapa conteúdo que poderia encerrar um script JSON-LD", () => {
    const data = { name: "</script><script>exemplo</script>" };
    expect(serializeJsonLd(data)).not.toContain("<");
    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });
  it("reúne entidades em um grafo único, sem IDs duplicados ou contextos repetidos", () => {
    const crumbs = breadcrumb([["Início", "/"], ["Mercury GLP", "/segmentos/glp"]]);
    const graph = jsonLdGraph([organization, organization, crumbs]);
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(2);
    expect(graph["@graph"].every(entity => !entity["@context"])).toBe(true);
    expect(crumbs["@id"]).toBe("https://mercurygestora.com.br/segmentos/glp#breadcrumb");
  });
});