import { useLocation } from "react-router-dom";
import SEO from "@/components/SEO";
import { CookieSettingsLink } from "@/components/CookieConsent";

const NotFound = () => {
  const location = useLocation();

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted">
      <SEO
        title="Página não encontrada (404) — Mercury Gestora"
        description="A página que você procura não existe ou foi movida. Conheça as soluções de marketing, tecnologia e inteligência comercial da Mercury Gestora."
        canonical={location.pathname}
        noindex
      />
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Página não encontrada</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Voltar para o início
        </a>
        <p className="mt-6 text-xs text-muted-foreground"><CookieSettingsLink /></p>
      </div>
    </main>
  );
};

export default NotFound;
