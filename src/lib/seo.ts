export const SITE_URL = "https://mercurygestora.com.br";

export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).href;

export const isPrivatePath = (path: string) =>
  /^\/(admin(?:\/|$)|api\/seo\/indexnow(?:\/|$)|r(?:\/|$)|loja\/(?:conta|carrinho|checkout|pedido)(?:\/|$))/.test(path);

export const serializeJsonLd = (data: Record<string, unknown>) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/** One coherent, deduplicated entity graph per rendered public page. */
export const jsonLdGraph = (entities: Record<string, unknown>[]) => ({
  "@context": "https://schema.org",
  "@graph": entities
    .filter((entity, index, all) => !entity["@id"] || all.findIndex(item => item["@id"] === entity["@id"]) === index)
    .map(entity => {
      const node = { ...entity };
      delete node["@context"];
      return node;
    }),
});

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Mercury Gestora",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
  taxID: "50.884.134/0001-90",
  description: "Empresa brasileira de marketing, tecnologia, automação e inteligência comercial para o desenvolvimento empresarial.",
  knowsAbout: ["Marketing digital", "Google Ads", "Meta Ads", "Perfil da Empresa no Google", "Automação comercial", "Inteligência comercial", "Marketing para revendas de GLP", "Marketing farmacêutico", "Marketing automotivo"],
  brand: ["glp", "farma", "auto", "nexus", "vendimais", "creatto"].map(key => ({ "@id": `${SITE_URL}/#brand-${key}` })),
  areaServed: { "@type": "Country", name: "Brasil" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-62-9361-8627",
    contactType: "sales",
    areaServed: "BR",
    availableLanguage: "pt-BR",
  },
  sameAs: ["https://www.instagram.com/mercurygestora"],
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Mercury Gestora",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const serviceSchema = (name: string, description: string, path: string, services: string[] = []) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(path)}#service`,
  url: absoluteUrl(path),
  name,
  description,
  ...(/^\/segmentos\/(glp|farma|auto)$/.test(path) ? {
    brand: { '@id': `${SITE_URL}/#brand-${path.split('/').at(-1)}` },
  } : path === '/tecnologia' ? { brand: { '@id': `${SITE_URL}/#brand-nexus` } } : {}),
  ...(['/segmentos/glp', '/tecnologia', '/solucoes/automacao'].includes(path) ? {
    subjectOf: { '@id': `${absoluteUrl('/tecnologia')}#software` },
  } : {}),
  serviceType: services.length ? services : name,
  ...(services.length ? { hasOfferCatalog: {
    "@type": "OfferCatalog",
    name,
    itemListElement: services.map(service => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service, provider: { "@id": `${SITE_URL}/#organization` } },
    })),
  } } : {}),
  areaServed: { "@type": "Country", name: "Brasil" },
  provider: { "@id": `${SITE_URL}/#organization` },
});

interface SeoProduct {
  id: string;
  name: string;
  slug: string;
  sku?: string | null;
  short_description?: string | null;
  description?: string | null;
  stock: number;
  made_to_order: boolean;
}

export const productSchema = (product: SeoProduct, price: number, images: string[]) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${absoluteUrl(`/loja/produto/${product.slug}`)}#product`,
  name: product.name,
  description: product.short_description || product.description || product.name,
  ...(images.length ? { image: images.map(absoluteUrl) } : {}),
  sku: product.sku || product.id,
  brand: { "@type": "Brand", name: "Mercury Gestora" },
  offers: {
    "@type": "Offer",
    price: price.toFixed(2),
    priceCurrency: "BRL",
    availability: product.made_to_order
      ? "https://schema.org/MadeToOrder"
      : product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url: absoluteUrl(`/loja/produto/${product.slug}`),
    seller: { "@id": `${SITE_URL}/#organization` },
  },
});

export const breadcrumb = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${absoluteUrl(items.at(-1)?.[1] ?? "/")}#breadcrumb`,
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});
