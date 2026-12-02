import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { absoluteUrl, isPrivatePath, serializeJsonLd, SITE_URL } from "@/lib/seo";
import { pageAbout, publicEntitySchemas } from "@/lib/semantic";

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

  const jsonLdArray = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];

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

      {!hidden && <script type="application/ld+json">{serializeJsonLd({
        "@context": "https://schema.org",
        "@type": pathname === "/sobre" ? "AboutPage" : "WebPage",
        "@id": `${fullCanonical}#webpage`,
        url: fullCanonical,
        name: title,
        description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: pageAbout(pathname),
        publisher: { "@id": `${SITE_URL}/#organization` },
      })}</script>}

      {(!hidden ? [...publicEntitySchemas(pathname), ...jsonLdArray].filter((data, index, all) => !data["@id"] || all.findIndex(item => item["@id"] === data["@id"]) === index) : []).map((data, i) => (
        <script key={i} type="application/ld+json">
          {serializeJsonLd(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
