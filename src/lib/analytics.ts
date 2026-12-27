// Google Analytics 4. Independente do Lovable Cloud: nenhuma falha aqui pode interromper formulários, botões ou redirecionamentos.
import { isPrivatePath } from "@/lib/seo";

export const GA_MEASUREMENT_ID = "G-3GM8LXBKJY";
/** Contentor oficial (Google tag) que carrega o script; o ID de medição acima é o destino GA4 dentro dele.
 *  O Google não entrega o script pelo ID de medição desta propriedade (404), somente pelo contentor. */
export const GOOGLE_TAG_ID = "GT-W6B4CZD6";

type Params = Record<string, string | number | boolean | undefined | Record<string, string>[]>;
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Painel administrativo e links rastreáveis não carregam nem enviam nada ao Analytics. */
export const isUntrackedPath = (path: string) => /^\/(admin|r)(\/|$)/.test(path);

const CAMPAIGN_PARAM = /^(utm_[a-z_]+|gclid|gbraid|wbraid|dclid|fbclid|msclkid|srsltid)$/;

/** Endereço da página sem fragmento e somente com parâmetros de origem de tráfego. */
export function safeLocation(href: string): string {
  try {
    const url = new URL(href);
    const kept = new URLSearchParams();
    url.searchParams.forEach((value, key) => { if (CAMPAIGN_PARAM.test(key)) kept.set(key, value.slice(0, 200)); });
    const query = kept.toString();
    return `${url.origin}${url.pathname}${query ? `?${query}` : ""}`;
  } catch {
    return "";
  }
}

/** Texto de botão sem e-mails nem sequências numéricas (telefone, CPF, CEP). */
export function safeText(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]")
    .replace(/[+(]?\d[\d\s().-]{5,}\d/g, "[numero]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

export interface ClickInfo { href?: string | null; label: string; placement: string; path: string; override?: string | null }
export interface TrackedEvent { name: string; params: Params }

const SERVICE_PATH = /^\/(solucoes\/[^/]+|segmentos\/[^/]+|tecnologia|creatto|vendimais|vendi-mais)\/?$/;

/** Decide o evento de um clique. Nunca inclui a consulta do link, onde ficam as mensagens de WhatsApp. */
export function classifyClick({ href, label, placement, path, override }: ClickInfo): TrackedEvent | null {
  const cta_text = safeText(label);
  if (isUntrackedPath(path) || (isPrivatePath(path) && !override) || !cta_text) return null;
  const base: Params = { cta_text, cta_location: placement, page_path: path };
  if (override) return { name: override, params: base };
  if (!href || href.startsWith("#")) return { name: "cta_click", params: { ...base, link_type: href ? "ancora" : "botao" } };
  if (/^mailto:/i.test(href)) return { name: "cta_click", params: { ...base, link_type: "email" } };
  if (/^tel:/i.test(href)) return { name: "cta_click", params: { ...base, link_type: "telefone" } };
  if (/^whatsapp:/i.test(href)) return { name: "whatsapp_click", params: { ...base, link_domain: "whatsapp" } };
  let url: URL;
  try { url = new URL(href, "https://mercurygestora.com.br"); } catch { return null; }
  const host = url.hostname.replace(/^www\./, "");
  if (/^(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)$/.test(host)) {
    return { name: "whatsapp_click", params: { ...base, link_domain: host } };
  }
  if (host !== "mercurygestora.com.br") return { name: "cta_click", params: { ...base, link_type: "externo", link_domain: host } };
  const product = url.pathname.match(/^\/loja\/produto\/([^/]+)\/?$/);
  if (product) {
    return { name: "select_item", params: { ...base, item_list_name: path, items: [{ item_id: product[1], item_name: cta_text }] } };
  }
  if (SERVICE_PATH.test(url.pathname)) {
    return { name: "select_content", params: { ...base, content_type: "servico", content_id: url.pathname } };
  }
  return { name: "cta_click", params: { ...base, link_type: "interno", link_path: url.pathname } };
}

let started = false;

function gtag(...args: unknown[]) {
  (window as GtagWindow).gtag?.(...args);
}

/** Carrega a tag uma única vez; a primeira visualização vai com o endereço já limpo. */
export function startAnalytics() {
  if (started || typeof window === "undefined") return;
  started = true;
  try {
    const w = window as GtagWindow;
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag !== "function") {
      // eslint-disable-next-line prefer-rest-params -- gtag.js exige o objeto arguments
      w.gtag = function () { w.dataLayer!.push(arguments); };
    }
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    gtag("js", new Date());
    gtag("set", "developer_id.dZjgwMW", true);
    // send_page_view desligado: a primeira visualização é enviada abaixo sem parâmetros pessoais do endereço.
    // As trocas de rota são contadas pela medição otimizada do GA4 (alterações no histórico do navegador).
    // A configuração usa o contentor: configurar direto o ID de medição faz o Google buscar um script que não existe (404)
    // e nenhum evento sai. O contentor encaminha os eventos ao destino GA4 (GA_MEASUREMENT_ID).
    gtag("config", GOOGLE_TAG_ID, { send_page_view: false });
    window.setTimeout(() => {
      try {
        gtag("event", "page_view", { page_location: safeLocation(window.location.href), page_title: document.title });
      } catch { /* ignora */ }
    }, 300);
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
    document.head.appendChild(script);
  } catch { /* o site segue funcionando sem medição */ }
}

/** Envia um evento ao GA4. Nunca lança erro e nunca recebe dados digitados pelo visitante. */
export function trackEvent(name: string, params: Params = {}) {
  try {
    if (!started || typeof window === "undefined" || isUntrackedPath(window.location.pathname)) return;
    gtag("event", name, { page_path: window.location.pathname, page_location: safeLocation(window.location.href), ...params });
  } catch { /* ignora */ }
}
