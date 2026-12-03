import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BarChart3, Box, ChevronDown, ClipboardCheck, Gauge, LayoutGrid, Link2, LogOut, Megaphone, Menu, Monitor, Moon,
  Package, Percent, Settings, Store, Sun, Tag, Users, UsersRound, Wallet, X,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/lib/loja/useAuth";
import { useScopedTheme, ThemeChoice } from "@/lib/admin/theme";
import logo from "@/assets/mercury-logo.png";
import AdminLogin from "./AdminLogin";
import "./admin.css";

type Item = { to: string; label: string; icon: any; end?: boolean; external?: boolean };
const groups: { title: string; items: Item[] }[] = [
  { title: "Visão geral", items: [{ to: "/admin", label: "Dashboard geral", icon: Gauge, end: true }] },
  { title: "Mercury Partners", items: [
    { to: "/admin/partners", label: "Dashboard de marketing", icon: BarChart3, end: true },
    { to: "/admin/partners/embaixadores", label: "Embaixadores", icon: Users },
    { to: "/admin/partners/campanhas", label: "Campanhas", icon: Megaphone },
    { to: "/admin/partners/links", label: "Links rastreáveis", icon: Link2 },
    { to: "/admin/partners/entregas", label: "Entregas e obrigações", icon: ClipboardCheck },
    { to: "/admin/partners/investimentos", label: "Investimentos", icon: Wallet },
  ] },
  { title: "Comunidades", items: [{ to: "/admin/comunidades", label: "Mercury GLP Brasil", icon: UsersRound }] },
  { title: "Institucional", items: [
    { to: "/admin/seo-indexacao", label: "SEO e Indexação", icon: Monitor },
    { to: "/admin/indicadores-institucionais", label: "Indicadores Institucionais", icon: BarChart3 },
    { to: "/admin/iniciativas-institucionais", label: "Iniciativas Institucionais", icon: ClipboardCheck },
  ] },
  { title: "Creatto — Loja", items: [
    { to: "/admin/loja", label: "Dashboard da loja", icon: BarChart3 },
    { to: "/admin/produtos", label: "Produtos", icon: Box },
    { to: "/admin/categorias", label: "Categorias", icon: LayoutGrid },
    { to: "/admin/segmentos", label: "Segmentos", icon: Tag },
    { to: "/admin/cupons", label: "Cupons", icon: Percent },
    { to: "/loja", label: "Visualizar loja", icon: Store, external: true },
  ] },
  { title: "Creatto — Operações", items: [{ to: "/admin/pedidos", label: "Pedidos", icon: Package }] },
  { title: "Sistema", items: [{ to: "/admin/configuracoes", label: "Configurações", icon: Settings }] },
];

const ThemeSwitch = ({ choice, set }: { choice: ThemeChoice; set: (c: ThemeChoice) => void }) => (
  <div className="inline-flex rounded-md border border-border p-0.5" role="group" aria-label="Tema">
    {([["light", Sun, "Claro"], ["dark", Moon, "Escuro"], ["system", Monitor, "Sistema"]] as const).map(([v, Icon, l]) => (
      <button key={v} onClick={() => set(v)} aria-label={`Tema ${l}`} aria-pressed={choice === v}
        className={`rounded p-1.5 ${choice === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
        <Icon className="h-4 w-4" />
      </button>
    ))}
  </div>
);

const AdminLayout = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const { choice, setChoice, dark } = useScopedTheme("mercury_admin_theme");
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const { pathname } = useLocation();
  const themeCls = `mercury-admin ${dark ? "admin-dark" : "admin-light"}`;

  if (loading) return <div className={`${themeCls} min-h-screen grid place-items-center bg-background text-muted-foreground`}>Carregando...</div>;
  if (!user || !isAdmin) return <AdminLogin loggedIn={!!user} />;

  const linkCls = (active: boolean) => `flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${active ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`;
  const nav = (
    <nav className="flex flex-col gap-3 p-3">
      {groups.map((g) => {
        const isClosed = closed[g.title] ?? false;
        return (
          <div key={g.title}>
            <button onClick={() => setClosed({ ...closed, [g.title]: !isClosed })} aria-expanded={!isClosed}
              className="flex w-full items-center justify-between px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {g.title}<ChevronDown className={`h-3 w-3 transition-transform ${isClosed ? "-rotate-90" : ""}`} />
            </button>
            {!isClosed && g.items.map((l) => l.external ? (
              <Link key={l.to} to={l.to} className={linkCls(false)}><l.icon className="h-4 w-4" /> {l.label}</Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => linkCls(isActive)}>
                <l.icon className="h-4 w-4" /> {l.label}
              </NavLink>
            ))}
          </div>
        );
      })}
      <button onClick={signOut} className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-destructive"><LogOut className="h-4 w-4" /> Sair</button>
    </nav>
  );

  const brand = (
    <div className="flex items-center gap-2 rounded-md bg-[#0C0C0C] px-3 py-2">
      <img src={logo} alt="Mercury Gestora" className="h-6 w-auto" />
      <div className="leading-tight"><div className="text-sm font-bold text-white">Mercury Admin</div><div className="text-[10px] text-white/60">Central administrativa do ecossistema Mercury</div></div>
    </div>
  );

  return (
    <div className={`${themeCls} flex min-h-screen bg-background text-foreground`}>
      <Helmet>
        <title>Mercury Admin | Mercury Gestora</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-[hsl(var(--admin-sidebar))] md:flex">
        <div className="p-3">{brand}</div>
        <div className="flex-1 overflow-y-auto">{nav}</div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-14 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="md:hidden">{brand}</div>
          <div className="hidden truncate text-sm text-muted-foreground md:block">{pathname}</div>
          <div className="flex items-center gap-2">
            <ThemeSwitch choice={choice} set={setChoice} />
            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu do painel">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </header>
        {open && <div className="border-b border-border bg-[hsl(var(--admin-sidebar))] md:hidden">{nav}</div>}
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
};
export default AdminLayout;
