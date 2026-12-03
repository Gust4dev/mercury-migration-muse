import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { absoluteUrl, isPrivatePath, jsonLdGraph, serializeJsonLd, SITE_URL } from "@/lib/seo";
import { communityIndicatorsDataset, communityIndicatorsId, glpInitiativesId, pageAbout, pageMainEntity, pageMentions, publicEntitySchemas } from "@/lib/semantic";
import { usePublicIndicators } from "@/lib/institutional/indicators";
import { initiativeCatalog, usePublicInitiatives } from "@/lib/institutional/initiatives";

interface SEOProps {
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "product";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

const SEO = ({
  title,
  description,
  canonical,
  keywords,
  ogImage,
  ogType = "website",
  jsonLd,
  noindex = false,
}: SEOProps) => {
  const { pathname } = useLocation();
  const hidden = noindex || isPrivatePath(pathname);
  const fullCanonical = absoluteUrl(canonical);
  const image = ogImage ? absoluteUrl(ogImage) : undefined;
  const robots = hidden
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const hasIndicatorPage = ['/', '/segmentos/glp', '/comunidade'].includes(pathname);
  const { data: indicators = [] } = usePublicIndicators(pathname, !hidden && hasIndicatorPage);
  const { data: initiatives = [] } = usePublicInitiatives('glp', !hidden && pathname === '/segmentos/glp');

  const jsonLdArray = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];
  const indicatorDataset = hasIndicatorPage ? communityIndicatorsDataset(indicators) : null;
  const mentions = pageMentions(pathname);
  if (indicatorDataset) mentions.push({ '@id': communityIndicatorsId });
  if (initiatives.length && pathname === '/segmentos/glp' && !mentions.some(item => item['@id'] === glpInitiativesId)) {
    mentions.push({ '@id': glpInitiativesId });
  }

  const webPage: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": pathname === "/sobre" ? "AboutPage" : "WebPage",
    "@id": `${fullCanonical}#webpage`,
    url: fullCanonical,
    name: title,
    description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: pageAbout(pathname),
    mainEntity: pageMainEntity(pathname),
    ...(mentions.length ? { mentions } : {}),
    ...(jsonLdArray.some(item => item["@type"] === "BreadcrumbList") ? { breadcrumb: { "@id": `${fullCanonical}#breadcrumb` } } : {}),
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const graph = jsonLdGraph([
    webPage,
    ...publicEntitySchemas(pathname),
    ...jsonLdArray,
    ...(indicatorDataset ? [indicatorDataset] : []),
    ...(initiatives.length && pathname === '/segmentos/glp' ? [initiativeCatalog(initiatives)] : []),
  ]);

  return (
    <Helmet>
      <html lang="pt-BR" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <meta name="author" content="Mercury Gestora" />
      <meta name="language" content="Portuguese" />
      <link rel="alternate" hrefLang="pt-BR" href={fullCanonical} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Mercury Gestora" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      {image && <meta property="og:image" content={image} />}
      {image && <meta property="og:image:alt" content={title} />}

      {/* Twitter */}
      <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {!hidden && <script type="application/ld+json">{serializeJsonLd(graph)}</script>}
    </Helmet>
  );
};

export default SEO;
