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

export interface ClickInfo {
  href?: string | null; label: string; placement: string; path: string; override?: string | null;
  /** Identificador individual do botão: página, seção e posição. */
  ctaId?: string;
  /** Botão que envia um formulário: o envio válido é medido como form_submit_attempt, não como clique. */
  submit?: boolean;
  /** Âncora que leva a um formulário da própria página. */
  formTarget?: boolean;
  /** Tipo declarado no botão (data-ga-cta), para ações de contratação sem link. */
  cta?: string | null;
}
export interface TrackedEvent { name: string; params: Params }

const SERVICE_PATH = /^\/(solucoes\/[^/]+|segmentos\/[^/]+|tecnologia|creatto|vendimais|vendi-mais)\/?$/;

const slug = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Identificador individual de um contato comercial: página, seção e posição dentro da seção. */
export const buildCtaId = (path: string, section: string, position: number | string) =>
  [slug(path) || "home", slug(section) || "conteudo", String(position)].join("_").slice(0, 100);

/**
 * Decide o evento de um clique. Nunca inclui a consulta do link, onde ficam as mensagens de WhatsApp.
 * Contato comercial: whatsapp_click (WhatsApp) ou cta_click (e-mail, telefone, ida ao formulário, contratação), nunca os dois.
 * Navegação (menus, links institucionais, "Saiba mais") vira navigation_click e não conta como contato.
 */
export function classifyClick({ href, label, placement, path, override, ctaId, submit, formTarget, cta }: ClickInfo): TrackedEvent | null {
  const cta_text = safeText(label);
  if (isUntrackedPath(path) || (isPrivatePath(path) && !override) || !cta_text) return null;
  const base: Params = { cta_text, cta_location: placement, page_path: path };
  const commercial: Params = { ...base, cta_id: ctaId };
  if (override) return { name: override, params: commercial };
  if (submit) return null;
  if (href && /^whatsapp:/i.test(href)) return { name: "whatsapp_click", params: { ...commercial, link_domain: "whatsapp" } };
  if (href && /^mailto:/i.test(href)) return { name: "cta_click", params: { ...commercial, cta_type: "email" } };
  if (href && /^tel:/i.test(href)) return { name: "cta_click", params: { ...commercial, cta_type: "telefone" } };
  let url: URL | null = null;
  if (href && !href.startsWith("#")) {
    try { url = new URL(href, "https://mercurygestora.com.br"); } catch { return null; }
  }
  const host = url?.hostname.replace(/^www\./, "");
  if (host && /^(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)$/.test(host)) {
    return { name: "whatsapp_click", params: { ...commercial, link_domain: host } };
  }
  if (cta || formTarget) return { name: "cta_click", params: { ...commercial, cta_type: cta || "formulario" } };
  if (!href) return { name: "ui_click", params: base };
  if (!url) return { name: "navigation_click", params: { ...base, link_type: "ancora" } };
  if (host !== "mercurygestora.com.br") return { name: "navigation_click", params: { ...base, link_type: "externo", link_domain: host } };
  const product = url.pathname.match(/^\/loja\/produto\/([^/]+)\/?$/);
  if (product) {
    return { name: "select_item", params: { ...base, item_list_name: path, items: [{ item_id: product[1], item_name: cta_text }] } };
  }
  if (SERVICE_PATH.test(url.pathname)) {
    return { name: "select_content", params: { ...base, content_type: "servico", content_id: url.pathname } };
  }
  return { name: "navigation_click", params: { ...base, link_type: "interno", link_path: url.pathname } };
}

/** Eventos de clique que representam um contato comercial e recebem identificador individual. */
export const isCommercialEvent = (name: string | undefined) => name === "whatsapp_click" || name === "cta_click";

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
