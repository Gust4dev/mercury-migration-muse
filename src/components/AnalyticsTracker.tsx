import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { buildCtaId, classifyClick, isCommercialEvent, isUntrackedPath, startAnalytics, trackEvent, type ClickInfo } from "@/lib/analytics";
import { isPrivatePath } from "@/lib/seo";
import { canTrack, onConsentChange, readChoice } from "@/lib/consent";

const placementOf = (el: Element) =>
  el.closest("header") ? "cabecalho"
    : el.closest("footer") ? "rodape"
    : el.closest("nav") ? "menu"
    : el.closest('[role="dialog"]') ? "janela"
    : el.closest("form") ? "formulario"
    : el.closest("section[id]")?.id || "conteudo";

const labelOf = (el: Element) =>
  el.getAttribute("data-ga-label") || el.getAttribute("aria-label") || el.textContent?.trim() ||
  el.querySelector("img[alt]")?.getAttribute("alt") || el.getAttribute("title") || "";

const CLICKABLE = 'a[href],button,[role="button"],[data-ga-event],[data-ga-cta]';

/** Seção de um botão: nome usado no identificador e o elemento que delimita a contagem de posição. */
function scopeOf(el: Element): { name: string; root: Element } {
  const marked = el.closest("[data-ga-section]");
  if (marked) return { name: marked.getAttribute("data-ga-section") || "conteudo", root: marked };
  const header = el.closest("header");
  if (header) return { name: "cabecalho", root: header };
  const footer = el.closest("footer");
  if (footer) return { name: "rodape", root: footer };
  const dialog = el.closest('[role="dialog"]');
  if (dialog) return { name: "janela", root: dialog };
  const section = el.closest("section");
  if (section) {
    const index = Array.from(document.querySelectorAll("section")).indexOf(section) + 1;
    return { name: section.id || section.getAttribute("aria-labelledby") || `secao-${index}`, root: section };
  }
  return { name: "conteudo", root: document.querySelector("main") || document.body };
}

function describe(el: Element): ClickInfo {
  const href = el.getAttribute("href");
  const target = href && href.length > 1 && href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
  return {
    href, label: labelOf(el), placement: placementOf(el), path: window.location.pathname,
    override: el.getAttribute("data-ga-event"), cta: el.getAttribute("data-ga-cta"),
    submit: (el as HTMLButtonElement).type === "submit" && !!el.closest("form"),
    formTarget: !!target && (target.matches("form") || !!target.querySelector("form")),
  };
}

const isCommercial = (el: Element) => {
  const info = describe(el);
  return !!info.override || isCommercialEvent(classifyClick(info)?.name);
};

/** Página, seção e posição: botões com o mesmo texto recebem identificadores diferentes. */
function ctaIdOf(el: Element): string {
  const explicit = el.getAttribute("data-ga-id");
  const { name, root } = scopeOf(el);
  if (explicit) return buildCtaId(window.location.pathname, name, explicit);
  const siblings = Array.from(root.querySelectorAll(CLICKABLE))
    .filter((c) => !c.closest("[data-ga-ignore]") && scopeOf(c).root === root && isCommercial(c));
  return buildCtaId(window.location.pathname, name, siblings.indexOf(el) + 1 || 1);
}

/** Medição global: vale para todas as rotas atuais e futuras, sem alterar os componentes das páginas. */
const AnalyticsTracker = () => {
  const { pathname } = useLocation();
  const startedForms = useRef(new Set<string>());

  useEffect(() => {
    if (!isUntrackedPath(pathname)) startAnalytics();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      try {
        const el = (event.target as Element | null)?.closest?.(CLICKABLE);
        if (!el || el.closest("[data-ga-ignore]")) return;
        const info = describe(el);
        let tracked = classifyClick(info);
        if (tracked && (info.override || isCommercialEvent(tracked.name))) tracked = classifyClick({ ...info, ctaId: ctaIdOf(el) });
        if (tracked) trackEvent(tracked.name, tracked.params);
      } catch { /* ignora */ }
    };
    const onFocus = (event: FocusEvent) => {
      try {
        const field = event.target as Element | null;
        const form = field?.matches?.("input,select,textarea") ? field.closest("form") : null;
        // Formulários de um campo só (busca) não contam como início de preenchimento.
        if (!form || form.closest("[data-ga-ignore]") || form.querySelectorAll("input,select,textarea").length < 2) return;
        const formId = form.id || form.getAttribute("name") || "formulario";
        const key = `${window.location.pathname}|${formId}`;
        if (startedForms.current.has(key)) return;
        startedForms.current.add(key);
        trackEvent("form_fill_start", { form_id: formId });
      } catch { /* ignora */ }
    };
    // Envio válido de formulário. Formulários com validação própria marcam data-ga-submit="manual" e enviam o evento depois de validar.
    const onSubmit = (event: Event) => {
      try {
        const form = event.target as HTMLFormElement | null;
        const path = window.location.pathname;
        if (!form?.matches?.("form") || form.closest("[data-ga-ignore]") || form.getAttribute("data-ga-submit") === "manual") return;
        if (isPrivatePath(path) || form.querySelectorAll("input,select,textarea").length < 2 || !form.checkValidity()) return;
        const formId = form.id || form.getAttribute("name") || "formulario";
        trackEvent("form_submit_attempt", { form_id: formId, cta_id: buildCtaId(path, formId, "envio") });
      } catch { /* ignora */ }
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("focusin", onFocus, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("focusin", onFocus, true);
    };
  }, []);

  // O Pixel da Meta não lê o Consent Mode: é pausado sem permissão de publicidade e religado quando ela é dada.
  // Sem recusa, nenhuma chamada extra é feita e o Pixel segue exatamente como instalado no index.html.
  useEffect(() => {
    let revoked = readChoice("advertising") === "denied";
    const sync = () => {
      canTrack("advertising")
        .then((ok) => {
          if (ok === !revoked) return;
          revoked = !ok;
          try { (window as { fbq?: (...a: unknown[]) => void }).fbq?.("consent", ok ? "grant" : "revoke"); } catch { /* ignora */ }
        })
        .catch(() => {});
    };
    sync();
    return onConsentChange(sync);
  }, []);

  return null;
};

export default AnalyticsTracker;
