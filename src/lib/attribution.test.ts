import { describe, expect, it } from "vitest";
import { buildDestination, isWithinWindow, mergeTouch } from "./attribution";

const t = (slug: string, at: number) => ({ slug, link_id: slug, partner_id: null, campaign_id: null, at });
const DAY = 86400000;

describe("atribuição 30 dias", () => {
  it("mantém a primeira origem dentro da janela e atualiza a última", () => {
    const a = mergeTouch(mergeTouch(null, t("a", 0)), t("b", 10 * DAY), 10 * DAY);
    expect(a.first.slug).toBe("a");
    expect(a.last.slug).toBe("b");
  });
  it("reinicia a primeira origem depois de 30 dias", () => {
    const a = mergeTouch(mergeTouch(null, t("a", 0)), t("b", 31 * DAY), 31 * DAY);
    expect(a.first.slug).toBe("b");
  });
  it("janela inclui exatamente 30 dias", () => {
    expect(isWithinWindow(t("a", 0), 30 * DAY)).toBe(true);
    expect(isWithinWindow(t("a", 0), 30 * DAY + 1)).toBe(false);
  });
});

describe("destino do link", () => {
  it("acrescenta UTMs sem sobrescrever as existentes", () => {
    expect(buildDestination("/comunidade?utm_source=x", { utm_source: "y", utm_medium: "ig" })).toBe("/comunidade?utm_source=x&utm_medium=ig");
  });
  it("preserva URL externa", () => {
    expect(buildDestination("https://wa.me/556293618627", {})).toBe("https://wa.me/556293618627");
  });
});
