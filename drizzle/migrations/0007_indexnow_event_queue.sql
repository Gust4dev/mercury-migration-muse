CREATE EXTENSION IF NOT EXISTS pg_net;
CREATE TABLE public.indexnow_queue (url text PRIMARY KEY, revision bigint NOT NULL DEFAULT 1, sent_revision bigint NOT NULL DEFAULT 0, reason text NOT NULL, content_hash text, attempts integer NOT NULL DEFAULT 0, next_attempt_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), last_error text);
GRANT SELECT ON public.indexnow_queue TO authenticated;
GRANT ALL ON public.indexnow_queue TO service_role;
ALTER TABLE public.indexnow_queue ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read IndexNow queue" ON public.indexnow_queue FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE TABLE public.indexnow_history (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), urls jsonb NOT NULL, reason text NOT NULL, api_status integer, state text NOT NULL, response text, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.indexnow_history TO authenticated;
GRANT ALL ON public.indexnow_history TO service_role;
ALTER TABLE public.indexnow_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read IndexNow history" ON public.indexnow_history FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX indexnow_history_created_idx ON public.indexnow_history(created_at DESC);
CREATE TABLE public.indexnow_state (id integer PRIMARY KEY CHECK(id=1), locked_until timestamptz, next_allowed_at timestamptz, verification text NOT NULL DEFAULT 'not_checked', checked_at timestamptz, last_error text, last_manifest_hash text);
GRANT SELECT ON public.indexnow_state TO authenticated;
GRANT ALL ON public.indexnow_state TO service_role;
ALTER TABLE public.indexnow_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read IndexNow state" ON public.indexnow_state FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
INSERT INTO public.indexnow_state(id) VALUES(1);
CREATE FUNCTION public.indexnow_enqueue(_url text, _reason text, _hash text DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
IF _url !~ '^https://mercurygestora\.com\.br/([a-z0-9/-]*)$' OR _url ~ '/(admin|r|loja/(conta|carrinho|checkout|pedido))(/|$)' THEN RETURN; END IF;
INSERT INTO public.indexnow_queue(url,reason,content_hash) VALUES(_url,_reason,_hash)
ON CONFLICT(url) DO UPDATE SET revision=indexnow_queue.revision+1, reason=EXCLUDED.reason, content_hash=EXCLUDED.content_hash, attempts=0, next_attempt_at=now(), updated_at=now(), last_error=NULL
WHERE _hash IS NULL OR indexnow_queue.content_hash IS DISTINCT FROM _hash;
END $$;
REVOKE ALL ON FUNCTION public.indexnow_enqueue(text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indexnow_enqueue(text,text,text) TO service_role;
CREATE FUNCTION public.indexnow_claim() RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$
WITH claimed AS (UPDATE public.indexnow_state SET locked_until=now()+interval '90 seconds',next_allowed_at=now()+interval '60 seconds' WHERE id=1 AND (locked_until IS NULL OR locked_until<now()) AND (next_allowed_at IS NULL OR next_allowed_at<now()) RETURNING id) SELECT EXISTS(SELECT 1 FROM claimed);
$$;
REVOKE ALL ON FUNCTION public.indexnow_claim() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indexnow_claim() TO service_role;
CREATE FUNCTION public.indexnow_wake() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
IF EXISTS(SELECT 1 FROM public.indexnow_queue WHERE revision>sent_revision AND attempts<8) THEN
PERFORM net.http_post(url:='https://xklhoycbmzighqdogcjr.supabase.co/functions/v1/indexnow',body:='{"action":"wake"}'::jsonb,timeout_milliseconds:=1000);
END IF;
EXCEPTION WHEN OTHERS THEN NULL;
END $$;
REVOKE ALL ON FUNCTION public.indexnow_wake() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indexnow_wake() TO service_role;
CREATE FUNCTION public.indexnow_content_event() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE old_row jsonb; new_row jsonb; p text; pid uuid; slug_value text; visible boolean; pages text[];
BEGIN
IF TG_OP<>'INSERT' THEN old_row:=to_jsonb(OLD); END IF;
IF TG_OP<>'DELETE' THEN new_row:=to_jsonb(NEW); END IF;
IF TG_OP='UPDATE' AND (old_row - ARRAY['updated_at','created_at','sales_count','cost']) IS NOT DISTINCT FROM (new_row - ARRAY['updated_at','created_at','sales_count','cost']) THEN RETURN NEW; END IF;
IF TG_TABLE_NAME='institutional_indicators' THEN
IF coalesce((old_row->>'published')::boolean,false) OR coalesce((new_row->>'published')::boolean,false) THEN
FOR p IN SELECT DISTINCT jsonb_array_elements_text(coalesce(old_row->'pages','[]'::jsonb)||coalesce(new_row->'pages','[]'::jsonb)) LOOP PERFORM public.indexnow_enqueue('https://mercurygestora.com.br'||p,TG_TABLE_NAME); END LOOP;
END IF;
ELSIF TG_TABLE_NAME='institutional_initiatives' THEN
IF coalesce((old_row->>'published')::boolean,false) OR coalesce((new_row->>'published')::boolean,false) THEN
PERFORM public.indexnow_enqueue('https://mercurygestora.com.br/segmentos/glp',TG_TABLE_NAME);
END IF;
ELSIF TG_TABLE_NAME IN ('products','categories','segments') THEN
IF coalesce((old_row->>'active')::boolean,false) OR coalesce((new_row->>'active')::boolean,false) THEN
p:=CASE TG_TABLE_NAME WHEN 'products' THEN '/loja/produto/' WHEN 'categories' THEN '/loja/categoria/' ELSE '/loja/segmento/' END;
IF old_row->>'slug' IS NOT NULL THEN PERFORM public.indexnow_enqueue('https://mercurygestora.com.br'||p||(old_row->>'slug'),TG_TABLE_NAME); END IF;
IF new_row->>'slug' IS NOT NULL AND new_row->>'slug' IS DISTINCT FROM old_row->>'slug' THEN PERFORM public.indexnow_enqueue('https://mercurygestora.com.br'||p||(new_row->>'slug'),TG_TABLE_NAME); END IF;
PERFORM public.indexnow_enqueue('https://mercurygestora.com.br/loja',TG_TABLE_NAME); PERFORM public.indexnow_enqueue('https://mercurygestora.com.br/loja/catalogo',TG_TABLE_NAME);
END IF;
ELSE
pid:=coalesce(new_row->>'product_id',old_row->>'product_id')::uuid;
IF TG_TABLE_NAME='product_variant_options' THEN SELECT product_id INTO pid FROM public.product_variants WHERE id=coalesce(new_row->>'variant_id',old_row->>'variant_id')::uuid; END IF;
SELECT slug,active INTO slug_value,visible FROM public.products WHERE id=pid;
IF visible THEN PERFORM public.indexnow_enqueue('https://mercurygestora.com.br/loja/produto/'||slug_value,TG_TABLE_NAME); END IF;
END IF;
PERFORM public.indexnow_wake();
IF TG_OP='DELETE' THEN RETURN OLD; ELSE RETURN NEW; END IF;
END $$;
REVOKE ALL ON FUNCTION public.indexnow_content_event() FROM PUBLIC,anon,authenticated;
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['institutional_indicators','institutional_initiatives','products','product_images','product_variants','product_variant_options','quantity_pricing','customization_fields','product_categories','product_segments','categories','segments'] LOOP EXECUTE format('CREATE TRIGGER indexnow_public_change AFTER INSERT OR UPDATE OR DELETE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.indexnow_content_event()',t); END LOOP; END $$;