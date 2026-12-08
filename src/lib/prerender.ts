export const GLP_PRERENDER_PATH = "/segmentos/glp";
export const GLP_PRERENDER_STATE_ID = "glp-dehydrated-state";

export const isGlpPrerenderPath = (pathname: string) =>
  pathname.replace(/\/+$/, "") === GLP_PRERENDER_PATH;

/** JSON in a non-executable script tag; escaping prevents tag/script injection. */
export function serializePrerenderState(value: unknown): string {
  return JSON.stringify(value)
    .replace(/&/g, "\\u0026")
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function readPrerenderState(document: Pick<Document, "getElementById">): unknown {
  const element = document.getElementById(GLP_PRERENDER_STATE_ID);
  if (!element?.textContent) return undefined;
  try {
    return JSON.parse(element.textContent);
  } catch {
    throw new Error("Estado público da pré-renderização GLP inválido.");
  }
}

const removeManagedHeadTags = (template: string) => template
  .replace(/<title\b(?=[^>]*\bdata-rh="true")[^>]*>[\s\S]*?<\/title>\s*/gi, "")
  .replace(/<(?:meta|link)\b(?=[^>]*\bdata-rh="true")[^>]*>\s*/gi, "")
  .replace(/<script\b(?=[^>]*\bdata-rh="true")[^>]*>[\s\S]*?<\/script>\s*/gi, "");

export function injectGlpPrerender(
  template: string,
  { body, head, serializedState }: { body: string; head: string; serializedState: string },
): string {
  const root = '<div id="root"></div>';
  if (!template.includes(root)) throw new Error("Elemento raiz não encontrado para a pré-renderização GLP.");
  if (!head.includes("<title") || !head.includes('rel="canonical"')) {
    throw new Error("Metadados essenciais ausentes na pré-renderização GLP.");
  }

  const html = removeManagedHeadTags(template)
    .replace("</head>", `${head}\n</head>`)
    .replace(root, `<div id="root" data-prerendered="glp">${body}</div>\n<script id="${GLP_PRERENDER_STATE_ID}" type="application/json">${serializedState}</script>`);

  assertGlpPrerender(html);
  return html;
}

export function assertGlpPrerender(html: string): void {
  const required = [
    "<title data-rh=\"true\">Marketing para Revendas de Gás e GLP | Mercury</title>",
    'name="description"',
    'property="og:title"',
    'property="og:url" content="https://mercurygestora.com.br/segmentos/glp"',
    'rel="canonical" href="https://mercurygestora.com.br/segmentos/glp"',
    "Venda mais gás.",
    "Pare de perder clientes na sua região.",
    "Marketing especializado para revendas de gás e GLP",
    "Perguntas frequentes",
    'href="/solucoes/gestao-de-trafego"',
    "<img",
    "alt=",
    "BreadcrumbList",
    'data-prerendered="glp"',
  ];
  const missing = required.filter((marker) => !html.includes(marker));
  if (missing.length) throw new Error(`Pré-renderização GLP incompleta: ${missing.join(", ")}`);

  const singletonChecks: Array<[string, RegExp]> = [
    ["título", /<title\b(?=[^>]*\bdata-rh="true")[^>]*>/gi],
    ["canonical", /<link\b(?=[^>]*rel="canonical")[^>]*>/gi],
    ["JSON-LD", /<script\b(?=[^>]*type="application\/ld\+json")[^>]*>/gi],
    ["H1", /<h1\b/gi],
  ];
  for (const [label, pattern] of singletonChecks) {
    const count = html.match(pattern)?.length ?? 0;
    if (count !== 1) throw new Error(`Pré-renderização GLP exige exatamente um ${label}; encontrado: ${count}.`);
  }
  if (/service_role|access_token|refresh_token/i.test(html)) throw new Error("Possível dado privado detectado no HTML GLP.");
}
