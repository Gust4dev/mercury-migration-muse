import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { buildDestination, getSessionId, getVisitorId, saveTouch } from "@/lib/attribution";

const RedirectLink = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!slug) { setMissing(true); return; }
    const p = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => { const v = p.get(k); if (v) utm[k] = v.slice(0, 200); });
    supabase.rpc("resolve_tracked_link", {
      _slug: slug, _visitor: getVisitorId(), _session: getSessionId(),
      _referrer: document.referrer || "", _ua: navigator.userAgent, _utm: utm,
    }).then(({ data, error }) => {
      const r = data as any;
      if (error || !r?.destination) { setMissing(true); return; }
      saveTouch({ slug: r.slug, link_id: r.link_id, partner_id: r.partner_id, campaign_id: r.campaign_id, at: Date.now() });
      const dest = buildDestination(r.destination, { ...(r.utm ?? {}), ...utm });
      if (dest.startsWith("/")) navigate(dest, { replace: true }); else window.location.replace(dest);
    });
  }, [slug, navigate]);
  return (
    <div className="grid min-h-screen place-items-center bg-background p-6 text-center text-foreground">
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      {missing ? (
        <div className="space-y-3"><p>Este link não está disponível.</p><a href="/" className="text-primary underline">Ir para a Mercury Gestora</a></div>
      ) : <p className="text-muted-foreground">Redirecionando...</p>}
    </div>
  );
};
export default RedirectLink;
