import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import InstitutionalIndicators from "./InstitutionalIndicators";
import InstitutionalFaq from "./InstitutionalFaq";
import InstitutionalNavbar from "./InstitutionalNavbar";
import InstitutionalFooter from "./InstitutionalFooter";
import "./institutional.css";

const InstitutionalLayout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
  <div className={`institutional-site min-h-screen bg-institutional-white font-institutional text-institutional-black${["/segmentos/glp", "/solucoes/presenca-digital"].includes(pathname) ? " institutional-compact-mobile" : ""}${pathname === "/solucoes/presenca-digital" ? " institutional-pd-mobile" : ""}`}>
    <a
      href="#conteudo-institucional"
      className="institutional-skip-link bg-institutional-yellow px-4 py-3 text-institutional-black"
    >
      Ir para o conteúdo
    </a>
    <InstitutionalNavbar />
    <main id="conteudo-institucional">{children}<InstitutionalIndicators path={pathname} /><InstitutionalFaq /></main>
    <InstitutionalFooter />
  </div>
  );
};

export default InstitutionalLayout;
