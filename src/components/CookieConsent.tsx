import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { isUntrackedPath } from "@/lib/analytics";
import { needsAnswer, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const OPEN_EVENT = "open-cookie-settings";
const POLICY_PATH = "/privacidade";

const ROWS: { purpose: Purpose; title: string; text: string }[] = [
  { purpose: "analytics", title: "Análise, fornecida por Google e Lovable", text: "Mede cliques, páginas visitadas e outras ações no site." },
  { purpose: "advertising", title: "Publicidade, fornecida pela Meta", text: "Usa cookies para medir o resultado dos nossos anúncios." },
];

const mainButton = "h-11 flex-1 rounded-full border border-[#FFD600] bg-[#FFD600] px-4 text-sm font-bold text-[#0C0C0C] focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

export const CookieSettingsLink = ({ className = "" }: { className?: string }) => (
  <button type="button" data-ga-ignore onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={`underline underline-offset-2 hover:opacity-80 ${className}`}>
    Configurações de cookies
  </button>
);

const CookieConsent = () => {
  const { pathname } = useLocation();
  const [mode, setMode] = useState<null | "banner" | "settings">(null);
  const [switches, setSwitches] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });
  const panel = useRef<HTMLDivElement>(null);
  const gpc = typeof navigator !== "undefined" && (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  const visible = mode !== null && !isUntrackedPath(pathname);
  const blocking = visible && pathname !== POLICY_PATH;

  useEffect(() => {
    let alive = true;
    needsAnswer(PURPOSES).then((needed) => { if (alive && needed) setMode((current) => current ?? "banner"); }).catch(() => {});
    const open = () => {
      setSwitches({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });
      setMode("settings");
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => { alive = false; window.removeEventListener(OPEN_EVENT, open); };
  }, []);

  // Fora da política de privacidade, o aviso bloqueia a página até a escolha.
  useEffect(() => {
    if (!blocking) return;
    const root = document.getElementById("root");
    const overflow = document.body.style.overflow;
    root?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href]"));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => {
      root?.removeAttribute("inert");
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", trap);
    };
  }, [blocking, mode]);

  // Na política de privacidade o aviso é um painel no rodapé que nunca cobre o fim do texto.
  useEffect(() => {
    if (!visible || blocking) return;
    const previous = document.body.style.paddingBottom;
    document.body.style.paddingBottom = `${panel.current?.offsetHeight ?? 0}px`;
    return () => { document.body.style.paddingBottom = previous; };
  }, [visible, blocking, mode]);

  if (!visible) return null;

  const answerAll = (choice: "granted" | "denied") => { saveChoices({ analytics: choice, advertising: choice }); setMode(null); };
  const saveSettings = () => {
    saveChoices({ analytics: switches.analytics ? "granted" : "denied", advertising: switches.advertising ? "granted" : "denied" });
    setMode(null);
  };

  const content = (
    <div
      ref={panel}
      data-ga-ignore
      {...(blocking ? { role: "dialog", "aria-modal": true } : { role: "region" })}
      aria-label="Preferências de cookies"
      className={`w-full max-w-lg border border-white/15 bg-[#0C0C0C] p-5 text-white shadow-2xl sm:p-6 ${blocking ? "max-h-[90vh] overflow-y-auto rounded-3xl" : "max-w-none rounded-t-3xl"}`}
      style={{ fontFamily: "'Questrial', sans-serif" }}
    >
      {mode === "banner" ? (
        <>
          <h2 className="text-lg font-bold">Sua privacidade</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Contamos as visitas sem identificar você. Se você aceitar, também medimos cliques e outras ações e usamos cookies para medir nossa publicidade. Isso nos ajuda a melhorar o site e a medir nossa publicidade.{" "}
            <Link to={POLICY_PATH} className="text-[#FFD600] underline underline-offset-2">Política de Privacidade</Link>
          </p>
          <div className="mt-5 flex gap-3">
            <button type="button" className={mainButton} onClick={() => answerAll("denied")}>Rejeitar tudo</button>
            <button type="button" className={mainButton} onClick={() => answerAll("granted")}>Aceitar tudo</button>
          </div>
          <button type="button" className="mt-4 w-full text-center text-sm text-white/70 underline underline-offset-2" onClick={() => setMode("settings")}>Configurações de cookies</button>
        </>
      ) : (
        <>
          <h2 className="text-lg font-bold">Configurações de cookies</h2>
          {gpc && <p className="mt-2 text-sm text-white/80">O sinal de privacidade do seu navegador está ativo e é respeitado: análise e publicidade ficam desligadas.</p>}
          <ul className="mt-4 space-y-4">
            <li className="flex items-start justify-between gap-4">
              <div><p className="text-sm font-bold">Necessários</p><p className="text-sm text-white/70">Contamos as visitas sem identificar você.</p></div>
              <span className="shrink-0 text-xs text-white/60">Sempre ativos</span>
            </li>
            {ROWS.map(({ purpose, title, text }) => {
              const on = !gpc && switches[purpose];
              return (
                <li key={purpose} className="flex items-start justify-between gap-4">
                  <div><p id={`cookie-${purpose}`} className="text-sm font-bold">{title}</p><p className="text-sm text-white/70">{text}</p></div>
                  <button
                    type="button" role="switch" aria-checked={on} aria-labelledby={`cookie-${purpose}`} disabled={gpc}
                    onClick={() => setSwitches((current) => ({ ...current, [purpose]: !current[purpose] }))}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${on ? "bg-[#FFD600]" : "bg-white/25"}`}
                  >
                    <span className={`absolute top-1 h-5 w-5 rounded-full bg-[#0C0C0C] transition-all ${on ? "left-6" : "left-1"}`} />
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" className={`${mainButton} mt-5 w-full`} onClick={saveSettings}>Salvar preferências</button>
          <p className="mt-3 text-center text-sm"><Link to={POLICY_PATH} className="text-white/70 underline underline-offset-2">Política de Privacidade</Link></p>
        </>
      )}
    </div>
  );

  return createPortal(
    blocking
      ? <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4">{content}</div>
      : <div className="fixed inset-x-0 bottom-0 z-[1000]">{content}</div>,
    document.body,
  );
};

export default CookieConsent;
