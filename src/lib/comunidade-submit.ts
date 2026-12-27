// Contingência do cadastro da Comunidade: o WhatsApp abre mesmo sem confirmação do cadastro.
export const SUBMIT_TIMEOUT_MS = 5000;

export type LeadMessage = {
  perfil: string; revenda: string; whatsapp: string; cidade: string; estado: string; bandeira: string; vendas: string;
  /** Protocolo real devolvido pelo cadastro; null quando o cadastro não foi confirmado. */
  protocol: string | null;
  /** true somente quando a planilha confirmou o recebimento. */
  sheetConfirmed: boolean;
};

/** Devolve o resultado da promessa, ou null se ela falhar ou passar do prazo. Nunca rejeita. */
export function settleWithin<T>(promise: PromiseLike<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), Math.max(0, ms));
    Promise.resolve(promise).then(
      (value) => { clearTimeout(timer); resolve(value); },
      () => { clearTimeout(timer); resolve(null); },
    );
  });
}

export function buildWhatsAppMessage(m: LeadMessage): string {
  const cadastro = m.protocol
    ? `Cadastro: ${m.protocol}${m.sheetConfirmed ? "" : "\nAtenção: registro na planilha pendente de confirmação."}`
    : "Cadastro: não confirmado — registro na planilha pendente de confirmação.";
  return `Olá, Mercury! Quero solicitar minha entrada gratuita na Comunidade GLP Brasil.\n\nSou: ${m.perfil}\nRevenda: ${m.revenda.trim()}\nWhatsApp: ${m.whatsapp}\nCidade: ${m.cidade.trim()}\nEstado: ${m.estado}\nBandeira: ${m.bandeira}\nVendas mensais: ${m.vendas}\n${cadastro}\n\nGostaria de receber o convite para participar da comunidade!`;
}

const CONFIRMED_KEY = "mg_comunidade_confirmados";

/** true na primeira confirmação de um protocolo neste navegador; reenvios do mesmo cadastro devolvem false. */
export function isFirstLeadConfirmation(protocol: string): boolean {
  try {
    const seen: string[] = JSON.parse(localStorage.getItem(CONFIRMED_KEY) || "[]");
    if (seen.includes(protocol)) return false;
    localStorage.setItem(CONFIRMED_KEY, JSON.stringify([...seen, protocol].slice(-20)));
  } catch { /* sem armazenamento: conta como novo */ }
  return true;
}
