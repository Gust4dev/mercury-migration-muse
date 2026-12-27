import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { classifyClick, isUntrackedPath, startAnalytics, trackEvent } from "@/lib/analytics";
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
        const el = (event.target as Element | null)?.closest?.('a[href],button,[role="button"],[data-ga-event]');
        if (!el || el.closest("[data-ga-ignore]")) return;
        const tracked = classifyClick({
          href: el.getAttribute("href"), label: labelOf(el), placement: placementOf(el),
          path: window.location.pathname, override: el.getAttribute("data-ga-event"),
        });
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
    document.addEventListener("click", onClick, true);
    document.addEventListener("focusin", onFocus, true);
    return () => {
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
