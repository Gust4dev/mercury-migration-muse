CREATE TABLE public.institutional_indicators (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
 value numeric(20,4) NOT NULL,
 prefix text NOT NULL DEFAULT '' CHECK (length(prefix) <= 16),
 suffix text NOT NULL DEFAULT '' CHECK (length(suffix) <= 24),
 description text NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
 source text NOT NULL DEFAULT '' CHECK (length(source) <= 2000),
 methodology text NOT NULL DEFAULT '' CHECK (length(methodology) <= 4000),
 last_updated date,
 segment text NOT NULL CHECK (segment IN ('gestora','glp','farma','auto')),
 sort_order integer NOT NULL DEFAULT 0,
 pages text[] NOT NULL DEFAULT '{}',
 published boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK (pages <@ ARRAY['/','/sobre','/segmentos','/segmentos/glp','/segmentos/farma','/segmentos/auto','/solucoes','/tecnologia','/comunidade','/loja']::text[]),
 CHECK (NOT published OR (length(trim(description)) > 0 AND length(trim(source)) > 0 AND length(trim(methodology)) > 0 AND last_updated IS NOT NULL AND cardinality(pages) > 0))
);
GRANT SELECT ON public.institutional_indicators TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.institutional_indicators TO authenticated;
GRANT ALL ON public.institutional_indicators TO service_role;
ALTER TABLE public.institutional_indicators ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published indicators visible to visitors" ON public.institutional_indicators FOR SELECT TO anon USING (published);
CREATE POLICY "Published indicators and admin drafts" ON public.institutional_indicators FOR SELECT TO authenticated USING (published OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins create indicators" ON public.institutional_indicators FOR INSERT TO authenticated WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins update indicators" ON public.institutional_indicators FOR UPDATE TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'))) WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins delete indicators" ON public.institutional_indicators FOR DELETE TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE INDEX institutional_indicators_public_pages_idx ON public.institutional_indicators USING gin(pages) WHERE published;
CREATE TABLE public.institutional_indicator_history (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 indicator_id uuid NOT NULL,
 action text NOT NULL CHECK(action IN ('INSERT','UPDATE','DELETE')),
 actor_id uuid,
 before_data jsonb,
 after_data jsonb,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.institutional_indicator_history TO authenticated;
GRANT ALL ON public.institutional_indicator_history TO service_role;
ALTER TABLE public.institutional_indicator_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read indicator history" ON public.institutional_indicator_history FOR SELECT TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE INDEX institutional_indicator_history_lookup_idx ON public.institutional_indicator_history(indicator_id, created_at DESC);
CREATE FUNCTION public.audit_institutional_indicator() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 INSERT INTO public.institutional_indicator_history(indicator_id, action, actor_id, before_data, after_data)
 VALUES (CASE WHEN TG_OP = 'DELETE' THEN OLD.id ELSE NEW.id END, TG_OP, auth.uid(), CASE WHEN TG_OP IN ('UPDATE','DELETE') THEN to_jsonb(OLD) ELSE NULL END, CASE WHEN TG_OP IN ('INSERT','UPDATE') THEN to_jsonb(NEW) ELSE NULL END);
 RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION public.audit_institutional_indicator() FROM PUBLIC, anon, authenticated;
CREATE FUNCTION public.touch_institutional_indicator() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
REVOKE ALL ON FUNCTION public.touch_institutional_indicator() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER institutional_indicators_touch BEFORE UPDATE ON public.institutional_indicators FOR EACH ROW EXECUTE FUNCTION public.touch_institutional_indicator();
CREATE TRIGGER institutional_indicators_audit AFTER INSERT OR UPDATE OR DELETE ON public.institutional_indicators FOR EACH ROW EXECUTE FUNCTION public.audit_institutional_indicator();