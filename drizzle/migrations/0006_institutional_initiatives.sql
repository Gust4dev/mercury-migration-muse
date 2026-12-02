CREATE TABLE public.institutional_initiatives (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 120),
 description text NOT NULL CHECK(length(trim(description)) BETWEEN 1 AND 2000),
 segment text NOT NULL DEFAULT 'glp' CHECK(segment IN ('gestora','glp','farma','auto')),
 status text NOT NULL CHECK(status IN ('operational','expanding','development','planning')),
 destination text CHECK(destination IS NULL OR destination IN ('/comunidade','/tecnologia','/solucoes/gestao-de-trafego','/loja/segmento/revenda-de-gas','/sobre','/contato')),
 sort_order integer NOT NULL DEFAULT 0,
 published boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.institutional_initiatives TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.institutional_initiatives TO authenticated;
GRANT ALL ON public.institutional_initiatives TO service_role;
ALTER TABLE public.institutional_initiatives ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors see published initiatives" ON public.institutional_initiatives FOR SELECT TO anon USING(published);
CREATE POLICY "Members see published initiatives and admins drafts" ON public.institutional_initiatives FOR SELECT TO authenticated USING(published OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins insert initiatives" ON public.institutional_initiatives FOR INSERT TO authenticated WITH CHECK((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins update initiatives" ON public.institutional_initiatives FOR UPDATE TO authenticated USING((SELECT public.has_role((SELECT auth.uid()), 'admin'))) WITH CHECK((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins delete initiatives" ON public.institutional_initiatives FOR DELETE TO authenticated USING((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE TRIGGER institutional_initiatives_touch BEFORE UPDATE ON public.institutional_initiatives FOR EACH ROW EXECUTE FUNCTION public.touch_institutional_indicator();
INSERT INTO public.institutional_initiatives(name, description, segment, status, destination, sort_order, published) VALUES
('Comunidade Mercury GLP Brasil','Comunidade nacional no WhatsApp para troca de experiências, conhecimento e conexões entre profissionais do setor de revenda de gás.','glp','operational','/comunidade',1,true),
('Mercury Nexus®','Plataforma tecnológica própria de automação comercial, remarketing, atendimento e inteligência artificial.','glp','operational','/tecnologia',2,true),
('Gestão de tráfego especializada em GLP','Gestão de Google Ads e Meta Ads para revendas de gás em diferentes regiões do Brasil, integrada à presença local e ao acompanhamento comercial.','glp','operational','/solucoes/gestao-de-trafego',3,true),
('Mercury Loja','Produtos e soluções comerciais voltados a revendedores de gás, incluindo materiais personalizados para presença digital e experiência do cliente.','glp','operational','/loja/segmento/revenda-de-gas',4,true),
('Rede de embaixadores','Rede ativa e em expansão, com parcerias firmadas com influenciadores do mercado de GLP.','glp','expanding',NULL,5,true),
('Mercury Academy e aulas','Estruturação de conteúdos educacionais especializados em marketing, vendas, tecnologia e gestão empresarial. Não apresentada como catálogo de aulas já disponível.','glp','development',NULL,6,true),
('Pesquisas e inteligência de mercado','Desenvolvimento de estudos a partir de levantamentos internos sobre o perfil dos integrantes da comunidade, distribuição geográfica e bandeiras representadas. Os levantamentos não são apresentados como estudos públicos concluídos.','glp','development',NULL,7,true),
('Eventos e workshops','Planejamento dos primeiros eventos online para o início de 2027. Datas, programação e inscrições ainda não foram divulgadas.','glp','planning',NULL,8,true);