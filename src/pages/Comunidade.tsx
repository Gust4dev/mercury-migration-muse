import { attributionFields } from "@/lib/attribution";
import { useEffect, useMemo, useRef, useState } from "react";
import SEO from "@/components/SEO";
import { breadcrumb } from "@/lib/seo";
import InstitutionalIndicators from "@/components/institutional/InstitutionalIndicators";
import { routeFaqs } from "@/components/institutional/semantic-content";
import { Link } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { buildCtaId, trackEvent } from "@/lib/analytics";
import { buildWhatsAppMessage, isFirstLeadConfirmation, settleWithin, SUBMIT_TIMEOUT_MS } from "@/lib/comunidade-submit";
import logo from "@/assets/mercury-logo.png";
// Served from public/ because the main domain is hosted outside Lovable and cannot serve /__l5e/ CDN assets.
const GLP_ICON = "/comunidade/comunidade-glp.png";
const CONVERSAS_VIDEO = "/comunidade/conversas.mp4";
const CONVERSAS_POSTER = "/comunidade/conversas-poster.jpg";
import { CheckCircle2, Loader2 } from "lucide-react";

const WA_NUMBER = "556293618627";
const BENEFICIOS = ["Networking com revendedores de diferentes estados","Troca de experiências empresariais","Estratégias para vender mais gás","Conhecimento sobre marketing e tecnologia","Desenvolvimento comercial","Informações relevantes sobre o mercado de GLP","Participação gratuita"];
const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
const BANDEIRAS = ["Bandeira Branca (Independente)","Ultragaz","Copa Energia","Nacional Gás","Supergasbras","Consigaz","Outra"];
const PERFIS = ["Dono de revenda","Entregador","Agência de marketing","Software","Outro"];
const VENDAS = ["Até 100 botijões","101 a 300","301 a 500","501 a 1.000","1.001 a 2.000","2.001 a 5.000","Acima de 5.000"];
const UTM_KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"];

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0,2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
  return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
};

const schema = z.object({
  perfil: z.string().min(1, "Selecione quem você é"),
  perfilOutro: z.string().trim().max(60).optional(),
  revenda: z.string().trim().min(2, "Informe o nome da revenda").max(120),
  whatsapp: z.string().refine((v) => /^[1-9]{2}9?\d{8}$/.test(v.replace(/\D/g, "")) && (v.replace(/\D/g,"").length === 10 || v.replace(/\D/g,"")[2] === "9"), "WhatsApp inválido (inclua o DDD)"),
  cidade: z.string().trim().min(2, "Informe a cidade").max(100),
  estado: z.string().regex(/^[A-Z]{2}$/, "Selecione o estado"),
  bandeira: z.string().min(1, "Selecione a bandeira"),
  outra: z.string().trim().max(80).optional(),
  vendas: z.string().min(1, "Selecione a média de vendas"),
}).refine((d) => d.perfil !== "Outro" || (d.perfilOutro && d.perfilOutro.length >= 2), { path: ["perfilOutro"], message: "Conte o que você faz" }).refine((d) => d.bandeira !== "Outra" || (d.outra && d.outra.length >= 2), { path: ["outra"], message: "Informe a companhia" });

const track = (ev: string, data?: object) => { try { (window as any).fbq?.("track", ev, data); } catch {} };

export default function Comunidade() {
  const [f, setF] = useState({ perfil: "", perfilOutro: "", revenda: "", whatsapp: "", cidade: "", estado: "", bandeira: "", outra: "", vendas: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ protocol: string | null; url: string } | null>(null);
  const [cities, setCities] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const markStart = () => { if (started.current) return; started.current = true; try { (window as any).fbq?.("trackCustom", "ComunidadeFormStart"); } catch {} };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playVideo = () => {
      if (!document.hidden) void video.play().catch(() => {});
    };

    playVideo();
    video.addEventListener("loadeddata", playVideo);
    video.addEventListener("canplay", playVideo);
    document.addEventListener("visibilitychange", playVideo);
    window.addEventListener("pageshow", playVideo);

    return () => {
      video.removeEventListener("loadeddata", playVideo);
      video.removeEventListener("canplay", playVideo);
      document.removeEventListener("visibilitychange", playVideo);
      window.removeEventListener("pageshow", playVideo);
    };
  }, []);

  const utm = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    const o: Record<string, string> = {};
    UTM_KEYS.forEach((k) => { const v = p.get(k); if (v) o[k] = v.slice(0, 200); });
    if (document.referrer) o.referrer = document.referrer.slice(0, 200);
    return { ...o, ...attributionFields() };
  }, []);

  useEffect(() => {
    if (!f.estado) return setCities([]);
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${f.estado}/municipios`)
      .then((r) => r.json()).then((d) => setCities(d.map((m: any) => m.nome))).catch(() => setCities([]));
  }, [f.estado]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: k === "whatsapp" ? maskPhone(e.target.value) : e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      trackEvent("form_error", { form_id: "formulario", error_type: "validacao", error_fields: Object.keys(errs).join(",") });
      return setErrors(errs);
    }
    setErrors({}); setLoading(true);
    trackEvent("form_submit_attempt", { form_id: "formulario", cta_id: buildCtaId("/comunidade", "formulario", "envio") });
    const perfil = f.perfil === "Outro" ? `Outro: ${f.perfilOutro.trim()}` : f.perfil;
    const bandeira = f.bandeira === "Outra" ? `Outra: ${f.outra.trim()}` : f.bandeira;
    // Contingência: o WhatsApp abre mesmo se o cadastro ou a planilha não responderem em 5 segundos.
    const deadline = Date.now() + SUBMIT_TIMEOUT_MS;
    let protocol: string | null = null;
    let sheetConfirmed = false;
    try {
      const saved = await settleWithin(supabase.rpc("submit_comunidade_lead", {
        _perfil: perfil, _revenda: f.revenda, _whatsapp: f.whatsapp, _cidade: f.cidade, _estado: f.estado,
        _bandeira: bandeira, _vendas: f.vendas, _utm: utm,
      }), SUBMIT_TIMEOUT_MS);
      if (saved && !saved.error && typeof saved.data === "string" && /^GLP-[A-F0-9]{8}$/.test(saved.data)) protocol = saved.data;
      if (protocol) {
        // keepalive mantém o envio à planilha em andamento mesmo depois do redirecionamento.
        const synced = await settleWithin(fetch(`https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/comunidade-sheets-sync`, {
          method: "POST", keepalive: true,
          headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}` },
          body: JSON.stringify({ protocol }),
        }).then((res) => (res.ok ? res.json() : null)), deadline - Date.now());
        sheetConfirmed = synced?.synced === true;
      }
    } catch { /* segue para o WhatsApp */ }
    setLoading(false);
    track("Lead", { content_name: "Comunidade GLP Brasil" });
    // GA4: somente nomes de eventos e motivos; nenhum dado preenchido é enviado.
    const pending = !protocol ? "cadastro_nao_confirmado" : !sheetConfirmed ? "planilha_pendente" : null;
    // Somente cadastro novo confirmado: reenvios do mesmo protocolo neste navegador não contam outra vez.
    if (protocol && isFirstLeadConfirmation(protocol)) trackEvent("generate_lead", { form_id: "formulario", lead_type: "comunidade_glp" });
    if (pending) {
      trackEvent("form_error", { form_id: "formulario", error_type: pending });
      trackEvent("whatsapp_fallback", { form_id: "formulario", reason: pending });
    }
    trackEvent("whatsapp_redirect", { form_id: "formulario", method: "automatico" });
    const msg = buildWhatsAppMessage({ perfil, revenda: f.revenda, whatsapp: f.whatsapp, cidade: f.cidade, estado: f.estado, bandeira, vendas: f.vendas, protocol, sheetConfirmed });
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    setDone({ protocol, url });
    track("Contact");
    window.location.href = url;
  };

  const input = "w-full h-14 rounded-2xl bg-muted border border-border px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary";
  const Err = ({ k }: { k: string }) => errors[k] ? <p className="text-xs text-destructive mt-1">{errors[k]}</p> : null;

  return (
    <div className="min-h-screen bg-card text-foreground" style={{ fontFamily: "'Questrial', sans-serif" }}>
      <SEO title="Grupo Gratuito de Revendedores de Gás e GLP | Mercury" description="Participe gratuitamente do grupo de WhatsApp de revendedores de gás e GLP. Conheça empresários de todo o Brasil, compartilhe experiências e aprenda estratégias de vendas." canonical="/comunidade" jsonLd={breadcrumb([["Início", "/"], ["Comunidade GLP Brasil", "/comunidade"]])} />
      <main className="mx-auto w-full max-w-md px-4 pt-6 pb-10 sm:py-12">
        <img src={logo} alt="Mercury Gestora" className="h-8 w-auto mx-auto mb-6" />
        <div className="flex flex-col items-center mb-6">
          <img src={GLP_ICON} alt="Comunidade Revendas de GLP" width={112} height={112} className="h-28 w-28 rounded-full object-cover" />
          <p className="mt-2 text-sm font-semibold">Revendas de GLP</p>
        </div>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold text-center leading-tight">Grupo gratuito de <span className="text-primary">revendedores de gás do Brasil.</span></h1>
        <p className="mt-3 text-center text-base">Faça parte da Comunidade Mercury GLP Brasil e conecte-se com empresários que enfrentam os mesmos desafios comerciais que você.</p>
        <p className="mt-3 text-center text-sm text-muted-foreground">Um espaço gratuito para revendedores de gás e profissionais do mercado de GLP compartilharem experiências, conhecerem estratégias comerciais, acompanharem informações do setor e desenvolverem seus negócios.</p>
        <a href="#formulario" onClick={() => track("ViewContent", { content_name: "CTA participar — Comunidade" })} className="mt-5 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">Participar gratuitamente da comunidade</a>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-center">Veja como é a <span className="text-primary">conversa</span> na comunidade</h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">Revendedores trocando experiências, novidades e oportunidades todos os dias.</p>
          <div className="mt-5 mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-border shadow-2xl pointer-events-none">
            <video ref={videoRef} poster={CONVERSAS_POSTER} autoPlay muted loop playsInline preload="auto" disablePictureInPicture className="block w-full h-auto"><source src={CONVERSAS_VIDEO} type="video/mp4" /></video>
          </div>
        </section>

        {done ? (
          <div className="mt-8 rounded-3xl border border-primary/40 bg-muted p-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-3 text-xl font-bold">Cadastro recebido!</h2>
            <p className="mt-2 text-sm text-muted-foreground">{done.protocol && <>Protocolo <strong className="text-foreground">{done.protocol}</strong>. </>}Agora envie a mensagem no WhatsApp para concluir sua solicitação.</p>
            <a href={`https://wa.me/${WA_NUMBER}`} onClick={(e) => { e.preventDefault(); track("Contact"); window.location.href = done.url; }} className="mt-5 flex h-14 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">ABRIR WHATSAPP</a>
          </div>
        ) : (
          <form id="formulario" aria-label="Cadastro na comunidade" onSubmit={submit} onFocusCapture={markStart} noValidate data-ga-submit="manual" className="mt-8 space-y-4 rounded-3xl bg-background/60 p-4 sm:p-6 border border-border">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Sou:</label>
              <select className={input} value={f.perfil} onChange={set("perfil")}>
                <option value="">Selecione</option>
                {PERFIS.map((p) => <option key={p}>{p}</option>)}
              </select><Err k="perfil" />
            </div>
            {f.perfil === "Outro" && <div><input className={input} placeholder="Conte o que você faz" value={f.perfilOutro} onChange={set("perfilOutro")} maxLength={60} /><Err k="perfilOutro" /></div>}
            <div><input className={input} placeholder="Nome da revenda" value={f.revenda} onChange={set("revenda")} maxLength={120} /><Err k="revenda" /></div>
            <div><input className={input} placeholder="WhatsApp com DDD" inputMode="tel" value={f.whatsapp} onChange={set("whatsapp")} /><Err k="whatsapp" /></div>
            <div>
              <select className={input} value={f.estado} onChange={set("estado")}>
                <option value="">Estado de atuação</option>
                {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select><Err k="estado" />
            </div>
            <div>
              <input className={input} placeholder="Cidade de atuação" list="cidades" value={f.cidade} onChange={set("cidade")} maxLength={100} />
              <datalist id="cidades">{cities.map((c) => <option key={c} value={c} />)}</datalist><Err k="cidade" />
            </div>
            <div>
              <select className={input} value={f.bandeira} onChange={set("bandeira")}>
                <option value="">Bandeira / Companhia</option>
                {BANDEIRAS.map((b) => <option key={b}>{b}</option>)}
              </select><Err k="bandeira" />
            </div>
            {f.bandeira === "Outra" && <div><input className={input} placeholder="Qual companhia?" value={f.outra} onChange={set("outra")} maxLength={80} /><Err k="outra" /></div>}
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Quantos botijões sua revenda vende, em média, por mês?</label>
              <select className={input} value={f.vendas} onChange={set("vendas")}>
                <option value="">Selecione</option>
                {VENDAS.map((v) => <option key={v}>{v}</option>)}
              </select><Err k="vendas" />
            </div>
            <Err k="form" />
            <button type="submit" disabled={loading} className="flex h-16 w-full items-center justify-center rounded-full bg-primary text-base sm:text-lg font-bold text-primary-foreground shadow-lg transition active:scale-[0.98] disabled:opacity-70">
              {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : "SOLICITAR ENTRADA GRATUITAMENTE"}
            </button>
            <p className="text-xs text-center text-muted-foreground">Participação gratuita e sujeita a aprovação. Seus dados serão usados para analisar a solicitação e administrar a comunidade. <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</p>
          </form>
        )}

        <p className="mt-8 text-center text-muted-foreground">Conecte-se gratuitamente com revendedores de gás de todo o Brasil. Compartilhe experiências, estratégias e novidades do mercado de GLP.</p>
        <p className="mt-3 text-center text-sm text-primary">Comunidade exclusiva para profissionais do setor de revenda de gás.</p>
        <p className="mt-4 text-center text-sm text-muted-foreground">Uma iniciativa da Mercury Gestora, conectada à <Link to="/segmentos/glp" className="underline underline-offset-4">Mercury GLP, marketing especializado para revendas de gás</Link>.</p>
        <section className="mt-8" aria-labelledby="beneficios-comunidade">
          <h2 id="beneficios-comunidade" className="text-xl font-bold text-center">O que você encontra na comunidade</h2>
          <ul className="mt-4 space-y-2 text-sm">{BENEFICIOS.map((b) => <li key={b} className="flex items-start gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{b}</li>)}</ul>
        </section>
        <InstitutionalIndicators path="/comunidade" operational />
        <section className="mt-8" aria-labelledby="faq-comunidade">
          <h2 id="faq-comunidade" className="text-xl font-bold text-center">Perguntas frequentes</h2>
          <div className="mt-4 border-t border-border">{routeFaqs["/comunidade"].map((e) => <details key={e.question} className="border-b border-border py-4"><summary className="cursor-pointer"><h3 className="inline text-base font-semibold">{e.question}</h3></summary><p className="mt-2 text-sm text-muted-foreground">{e.answer}</p></details>)}</div>
        </section>
      </main>
      <footer className="py-6 text-center text-xs text-muted-foreground border-t border-border">Comunidade GLP Brasil — Uma iniciativa Mercury Gestora. <CookieSettingsLink /></footer>
    </div>
  );
}
