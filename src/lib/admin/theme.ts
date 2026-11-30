import { useEffect, useState } from "react";

export type ThemeChoice = "light" | "dark" | "system";
const read = (key: string): ThemeChoice => {
  try { const v = localStorage.getItem(key); if (v === "light" || v === "dark" || v === "system") return v; } catch { /* */ }
  return "light";
};
const sysDark = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;

/** Tema com preferência própria por área (admin e loja usam chaves diferentes). */
export const useScopedTheme = (key: string) => {
  const [choice, setChoice] = useState<ThemeChoice>(() => read(key));
  const [dark, setDark] = useState(() => (choice === "system" ? sysDark() : choice === "dark"));
  useEffect(() => {
    try { localStorage.setItem(key, choice); } catch { /* */ }
    if (choice !== "system") { setDark(choice === "dark"); return; }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [choice, key]);
  return { choice, setChoice, dark: !!dark };
};
