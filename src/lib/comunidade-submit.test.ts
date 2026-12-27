import { describe, expect, it, vi } from "vitest";
import { buildWhatsAppMessage, isFirstLeadConfirmation, settleWithin, SUBMIT_TIMEOUT_MS } from "./comunidade-submit";

const base = { perfil: "Dono de revenda", revenda: " Gás Bom ", whatsapp: "(62) 99999-0000", cidade: "Anápolis", estado: "GO", bandeira: "Consigaz", vendas: "101 a 300" };

describe("contingência do cadastro da Comunidade", () => {
  it("usa 5 segundos como limite para detectar falhas", () => {
    expect(SUBMIT_TIMEOUT_MS).toBe(5000);
  });

  it("mantém a mensagem normal quando cadastro e planilha foram confirmados", () => {
    const msg = buildWhatsAppMessage({ ...base, protocol: "GLP-A1B2C3D4", sheetConfirmed: true });
    expect(msg).toContain("Cadastro: GLP-A1B2C3D4");
    expect(msg).not.toContain("pendente");
  });

  it("não inventa protocolo e marca pendência quando o cadastro não foi confirmado", () => {
    const msg = buildWhatsAppMessage({ ...base, protocol: null, sheetConfirmed: false });
    expect(msg).not.toMatch(/GLP-/);
    expect(msg).toContain("registro na planilha pendente de confirmação");
    for (const v of ["Dono de revenda", "Gás Bom", "(62) 99999-0000", "Anápolis", "GO", "Consigaz", "101 a 300"]) expect(msg).toContain(v);
  });

  it("marca pendência da planilha mesmo com protocolo real", () => {
    const msg = buildWhatsAppMessage({ ...base, protocol: "GLP-A1B2C3D4", sheetConfirmed: false });
    expect(msg).toContain("Cadastro: GLP-A1B2C3D4");
    expect(msg).toContain("pendente de confirmação");
  });

  it("desiste de esperar após o prazo e nunca rejeita", async () => {
    vi.useFakeTimers();
    const never = settleWithin(new Promise(() => {}), SUBMIT_TIMEOUT_MS);
    vi.advanceTimersByTime(SUBMIT_TIMEOUT_MS);
    await expect(never).resolves.toBeNull();
    vi.useRealTimers();
    await expect(settleWithin(Promise.reject(new Error("offline")), 50)).resolves.toBeNull();
    await expect(settleWithin(Promise.resolve("ok"), 50)).resolves.toBe("ok");
  });
});

describe("confirmação de novo cadastro", () => {
  it("conta o cadastro uma vez e ignora o reenvio do mesmo protocolo", () => {
    localStorage.clear();
    expect(isFirstLeadConfirmation("GLP-AAAA1111")).toBe(true);
    expect(isFirstLeadConfirmation("GLP-AAAA1111")).toBe(false);
    expect(isFirstLeadConfirmation("GLP-BBBB2222")).toBe(true);
  });
});
