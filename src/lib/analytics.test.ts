import { describe, expect, it } from "vitest";
import { classifyClick, isUntrackedPath, safeLocation, safeText } from "./analytics";

const click = (href: string | null, path = "/segmentos/glp", label = "Falar com um especialista") =>
  classifyClick({ href, label, placement: "content", path });

describe("Google Analytics sem dados pessoais", () => {
  it("mantém origem de tráfego e UTMs e remove o restante do endereço", () => {
    expect(safeLocation("https://mercurygestora.com.br/loja/pedido?numero=12&email=a%40b.com&utm_source=ig&gclid=X#access_token=abc"))
      .toBe("https://mercurygestora.com.br/loja/pedido?utm_source=ig&gclid=X");
    expect(safeLocation("https://mercurygestora.com.br/comunidade")).toBe("https://mercurygestora.com.br/comunidade");
  });

  it("remove e-mails e telefones de textos de botões", () => {
    expect(safeText("Enviar para joao@empresa.com.br")).toBe("Enviar para [email]");
    expect(safeText("Ligar (62) 99999-0000")).toBe("Ligar [numero]");
  });

  it("nunca envia a mensagem do link de WhatsApp", () => {
    const ev = click("https://wa.me/556293618627?text=Sou%20Jo%C3%A3o%2062999990000");
    expect(ev?.name).toBe("whatsapp_click");
    expect(JSON.stringify(ev)).not.toMatch(/Jo|62999990000|text=/);
    expect(ev?.params).toMatchObject({ cta_text: "Falar com um especialista", page_path: "/segmentos/glp", link_domain: "wa.me" });
  });

  it("identifica produtos, serviços e demais CTAs com botão e página de origem", () => {
    expect(click("/loja/produto/placa-qr", "/loja", "Placa QR")).toMatchObject({ name: "select_item", params: { items: [{ item_id: "placa-qr" }], page_path: "/loja" } });
    expect(click("/solucoes/trafego-pago", "/")).toMatchObject({ name: "select_content", params: { content_id: "/solucoes/trafego-pago" } });
    expect(click("/contato", "/")).toMatchObject({ name: "cta_click", params: { link_path: "/contato", cta_location: "content" } });
    expect(click(null, "/")).toMatchObject({ name: "cta_click", params: { link_type: "botao" } });
    expect(click("mailto:alguem@empresa.com", "/contato")?.params).not.toHaveProperty("link_path");
  });

  it("não mede cliques em áreas privadas nem carrega no painel", () => {
    expect(click("/loja", "/loja/checkout")).toBeNull();
    expect(click("/loja", "/admin/pedidos")).toBeNull();
    expect(isUntrackedPath("/admin")).toBe(true);
    expect(isUntrackedPath("/r/campanha")).toBe(true);
    expect(isUntrackedPath("/comunidade")).toBe(false);
  });
});
