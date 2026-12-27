import { describe, expect, it } from "vitest";
import { buildCtaId, classifyClick, isUntrackedPath, safeLocation, safeText } from "./analytics";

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

  it("mede produtos e serviços sem tratar navegação como contato comercial", () => {
    expect(click("/loja/produto/placa-qr", "/loja", "Placa QR")).toMatchObject({ name: "select_item", params: { items: [{ item_id: "placa-qr" }], page_path: "/loja" } });
    expect(click("/solucoes/trafego-pago", "/")).toMatchObject({ name: "select_content", params: { content_id: "/solucoes/trafego-pago" } });
    expect(click("/contato", "/", "Saiba mais")).toMatchObject({ name: "navigation_click", params: { link_path: "/contato", cta_location: "content" } });
    expect(click("/solucoes", "/", "Conheça nossas soluções")?.name).toBe("navigation_click");
    expect(click("#beneficios", "/")?.name).toBe("navigation_click");
    expect(click("https://mercurynexus.com.br", "/")?.name).toBe("navigation_click");
    expect(click(null, "/")?.name).toBe("ui_click");
  });

  it("classifica cada contato comercial em um único evento com identificador próprio", () => {
    const hero = classifyClick({ href: "https://wa.me/556293618627?text=oi", label: "Fale com nossa equipe", placement: "hero", path: "/", ctaId: buildCtaId("/", "hero", 1) });
    const menu = classifyClick({ href: "https://wa.me/556293618627?text=oi", label: "Fale com nossa equipe", placement: "cabecalho", path: "/", ctaId: buildCtaId("/", "cabecalho", 1) });
    expect(hero).toMatchObject({ name: "whatsapp_click", params: { cta_id: "home_hero_1" } });
    expect(menu).toMatchObject({ name: "whatsapp_click", params: { cta_id: "home_cabecalho_1" } });
    expect(buildCtaId("/segmentos/glp", "Seção Final", 2)).toBe("segmentos-glp_secao-final_2");
    expect(classifyClick({ href: "#formulario", label: "Participar", placement: "conteudo", path: "/comunidade", formTarget: true, ctaId: "comunidade_conteudo_1" }))
      .toMatchObject({ name: "cta_click", params: { cta_type: "formulario", cta_id: "comunidade_conteudo_1" } });
    expect(classifyClick({ href: null, label: "Adicionar ao carrinho", placement: "conteudo", path: "/loja/produto/x", cta: "contratacao" }))
      .toMatchObject({ name: "cta_click", params: { cta_type: "contratacao" } });
    expect(click("mailto:alguem@empresa.com", "/contato")).toMatchObject({ name: "cta_click", params: { cta_type: "email" } });
  });

  it("não mede o clique do botão de envio: o envio válido é form_submit_attempt", () => {
    expect(classifyClick({ href: null, label: "Solicitar entrada gratuitamente", placement: "formulario", path: "/comunidade", submit: true })).toBeNull();
  });

  it("não mede cliques em áreas privadas nem carrega no painel", () => {
    expect(click("/loja", "/loja/checkout")).toBeNull();
    expect(click("/loja", "/admin/pedidos")).toBeNull();
    expect(isUntrackedPath("/admin")).toBe(true);
    expect(isUntrackedPath("/r/campanha")).toBe(true);
    expect(isUntrackedPath("/comunidade")).toBe(false);
  });
});
