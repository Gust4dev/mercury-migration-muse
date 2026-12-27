import { HydrationBoundary, QueryClient, QueryClientProvider, type DehydratedState } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import { useEffect, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { isPrivatePath } from "@/lib/seo";
import { CartProvider } from "@/lib/loja/cart";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieConsent from "@/components/CookieConsent";
import Index from "./pages/Index.tsx";
import VendiMais from "./pages/VendiMais.tsx";

import Suporte from "./pages/Suporte.tsx";
import NotFound from "./pages/NotFound.tsx";
import Comunidade from "./pages/Comunidade.tsx";
import Privacidade from "./pages/Privacidade.tsx";
import SolutionsPage from "./pages/institucional/SolutionsPage.tsx";
import SolutionDetailPage from "./pages/institucional/SolutionDetailPage.tsx";
import SegmentsPage from "./pages/institucional/SegmentsPage.tsx";
import SegmentDetailPage from "./pages/institucional/SegmentDetailPage.tsx";
import TechnologyPage from "./pages/institucional/TechnologyPage.tsx";
import CreattoPage from "./pages/institucional/CreattoPage.tsx";
import AboutPage from "./pages/institucional/AboutPage.tsx";
import ContactPage from "./pages/institucional/ContactPage.tsx";

import LojaHome from "./pages/loja/LojaHome.tsx";
import Catalogo from "./pages/loja/Catalogo.tsx";
import ProdutoPage from "./pages/loja/ProdutoPage.tsx";
import CarrinhoPage from "./pages/loja/CarrinhoPage.tsx";
import CheckoutPage from "./pages/loja/CheckoutPage.tsx";
import PedidoPage from "./pages/loja/PedidoPage.tsx";
import ContaPage from "./pages/loja/ContaPage.tsx";

import AdminLayout from "./pages/admin/AdminLayout.tsx";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import AdminProdutos from "./pages/admin/AdminProdutos.tsx";
import AdminTaxonomy from "./pages/admin/AdminTaxonomy.tsx";
import AdminPedidos from "./pages/admin/AdminPedidos.tsx";
import AdminCupons from "./pages/admin/AdminCupons.tsx";
import AdminConfiguracoes from "./pages/admin/AdminConfiguracoes.tsx";
import AdminGeral from "./pages/admin/AdminGeral.tsx";
import IndicadoresInstitucionais from "./pages/admin/IndicadoresInstitucionais.tsx";
import IniciativasInstitucionais from "./pages/admin/IniciativasInstitucionais.tsx";
import SeoIndexacao from "./pages/admin/SeoIndexacao.tsx";
import PartnersDashboard from "./pages/admin/partners/PartnersDashboard.tsx";
import Embaixadores from "./pages/admin/partners/Embaixadores.tsx";
import Campanhas from "./pages/admin/partners/Campanhas.tsx";
import LinksRastreaveis from "./pages/admin/partners/Links.tsx";
import Entregas from "./pages/admin/partners/Entregas.tsx";
import Investimentos from "./pages/admin/partners/Investimentos.tsx";
import Comunidades from "./pages/admin/partners/Comunidades.tsx";
import RedirectLink from "./pages/RedirectLink.tsx";

const queryClient = new QueryClient();

interface AppProps {
  dehydratedState?: DehydratedState;
}

interface AppProvidersProps extends AppProps {
  children: ReactNode;
  queryClient?: QueryClient;
}

export const AppProviders = ({ children, dehydratedState, queryClient: providedClient }: AppProvidersProps) => (
  <QueryClientProvider client={providedClient ?? queryClient}>
    <HydrationBoundary state={dehydratedState}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </HydrationBoundary>
  </QueryClientProvider>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const PrivatePageRobots = () => {
  const { pathname } = useLocation();
  return isPrivatePath(pathname) ? <Helmet>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
  </Helmet> : null;
};

export const AppNavigation = () => (
  <>
    <ScrollToTop />
    <PrivatePageRobots />
    <CartProvider>
      <Routes>
            <Route path="/" element={<Index />} />

            {/* Institucional */}
            <Route path="/solucoes" element={<SolutionsPage />} />
            <Route path="/solucoes/:slug" element={<SolutionDetailPage />} />
            <Route path="/segmentos" element={<SegmentsPage />} />
            <Route path="/segmentos/:slug" element={<SegmentDetailPage />} />
            <Route path="/tecnologia" element={<TechnologyPage />} />
            <Route path="/creatto" element={<CreattoPage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/contato" element={<ContactPage />} />

            <Route path="/vendimais" element={<VendiMais />} />
            <Route path="/vendi-mais" element={<VendiMais />} />

            <Route path="/suporte" element={<Suporte />} />
            <Route path="/comunidade" element={<Comunidade />} />
            <Route path="/privacidade" element={<Privacidade />} />

            {/* Loja */}
            <Route path="/loja" element={<LojaHome />} />
            <Route path="/loja/catalogo" element={<Catalogo />} />
            <Route path="/loja/categoria/:slug" element={<Catalogo mode="categoria" />} />
            <Route path="/loja/segmento/:slug" element={<Catalogo mode="segmento" />} />
            <Route path="/loja/produto/:slug" element={<ProdutoPage />} />
            <Route path="/loja/carrinho" element={<CarrinhoPage />} />
            <Route path="/loja/checkout" element={<CheckoutPage />} />
            <Route path="/loja/pedido" element={<PedidoPage />} />
            <Route path="/loja/conta" element={<ContaPage />} />

            <Route path="/r/:slug" element={<RedirectLink />} />

            {/* Painel administrativo */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminGeral />} />
              <Route path="loja" element={<AdminDashboard />} />
              <Route path="partners" element={<PartnersDashboard />} />
              <Route path="partners/embaixadores" element={<Embaixadores />} />
              <Route path="partners/campanhas" element={<Campanhas />} />
              <Route path="partners/links" element={<LinksRastreaveis />} />
              <Route path="partners/entregas" element={<Entregas />} />
              <Route path="partners/investimentos" element={<Investimentos />} />
              <Route path="comunidades" element={<Comunidades />} />
              <Route path="indicadores-institucionais" element={<IndicadoresInstitucionais />} />
              <Route path="iniciativas-institucionais" element={<IniciativasInstitucionais />} />
              <Route path="seo-indexacao" element={<SeoIndexacao />} />
              <Route path="produtos" element={<AdminProdutos />} />
              <Route path="categorias" element={<AdminTaxonomy table="categories" title="Categorias" />} />
              <Route path="segmentos" element={<AdminTaxonomy table="segments" title="Segmentos" />} />
              <Route path="pedidos" element={<AdminPedidos />} />
              <Route path="cupons" element={<AdminCupons />} />
              <Route path="configuracoes" element={<AdminConfiguracoes />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
      </Routes>
    </CartProvider>
  </>
);

const App = ({ dehydratedState }: AppProps) => (
  <AppProviders dehydratedState={dehydratedState}>
    <BrowserRouter>
      <AnalyticsTracker />
      <CookieConsent />
      <AppNavigation />
    </BrowserRouter>
    <Analytics />
  </AppProviders>
);

export default App;
