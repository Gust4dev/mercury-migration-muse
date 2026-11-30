// Atribuição de origem (links rastreáveis Mercury Partners). Sem fingerprinting:
// apenas um identificador aleatório local e a origem dos últimos 30 dias.
const ATTR_KEY = "mercury_attr";
const VISITOR_KEY = "mercury_vid";
const SESSION_KEY = "mercury_sid";
export const ATTRIBUTION_WINDOW_DAYS = 30;

export interface Touch { slug: string; link_id: string; partner_id: string | null; campaign_id: string | null; at: number }
export interface Attribution { first: Touch; last: Touch }

const rid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

export const getVisitorId = () => {
  try {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v) { v = rid(); localStorage.setItem(VISITOR_KEY, v); }
    return v;
  } catch { return rid(); }
};
export const getSessionId = () => {
  try {
    let v = sessionStorage.getItem(SESSION_KEY);
    if (!v) { v = rid(); sessionStorage.setItem(SESSION_KEY, v); }
    return v;
  } catch { return rid(); }
};

export const isWithinWindow = (t: Touch, now = Date.now(), days = ATTRIBUTION_WINDOW_DAYS) =>
  now - t.at <= days * 86400000;

export const mergeTouch = (prev: Attribution | null, touch: Touch, now = Date.now()): Attribution => {
  if (!prev || !isWithinWindow(prev.first, now)) return { first: touch, last: touch };
  return { first: prev.first, last: touch };
};

export const getAttribution = (): Attribution | null => {
  try {
    const raw = localStorage.getItem(ATTR_KEY);
    if (!raw) return null;
    const a = JSON.parse(raw) as Attribution;
    return isWithinWindow(a.last) ? a : null;
  } catch { return null; }
};

export const saveTouch = (touch: Touch) => {
  try { localStorage.setItem(ATTR_KEY, JSON.stringify(mergeTouch(getAttribution(), touch))); } catch { /* ignore */ }
};

/** Campos planos para gravar junto a cadastros/pedidos. */
export const attributionFields = (): Record<string, string> => {
  const a = getAttribution();
  if (!a) return {};
  const o: Record<string, string> = { mercury_first_ref: a.first.slug, mercury_last_ref: a.last.slug };
  if (a.last.partner_id) o.mercury_partner_id = a.last.partner_id;
  if (a.last.campaign_id) o.mercury_campaign_id = a.last.campaign_id;
  o.mercury_first_at = new Date(a.first.at).toISOString();
  return o;
};

/** Monta o destino final acrescentando UTMs configuradas no link. */
export const buildDestination = (dest: string, utm: Record<string, string> | null | undefined) => {
  const isRelative = dest.startsWith("/") && !dest.startsWith("//");
  const u = new URL(dest, "https://placeholder.local");
  Object.entries(utm ?? {}).forEach(([k, v]) => { if (v && !u.searchParams.has(k)) u.searchParams.set(k, String(v)); });
  return isRelative ? u.pathname + u.search + u.hash : u.toString();
};
