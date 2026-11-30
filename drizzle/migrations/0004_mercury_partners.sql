CREATE TABLE public.partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  trade_name text,
  photo_url text,
  instagram text, tiktok text, youtube text, whatsapp text, email text,
  city text, state text,
  segments text[] NOT NULL DEFAULT '{}',
  followers integer,
  start_date date, end_date date,
  compensation_type text NOT NULL DEFAULT 'mensal',
  contract_value numeric NOT NULL DEFAULT 0,
  payment_frequency text,
  commission_percent numeric,
  goals text, obligations text, non_financial text, notes text,
  status text NOT NULL DEFAULT 'ativo',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  objective text NOT NULL DEFAULT 'comunidade',
  segment text,
  product text,
  channels text[] NOT NULL DEFAULT '{}',
  start_date date, end_date date,
  budget numeric NOT NULL DEFAULT 0,
  spent numeric NOT NULL DEFAULT 0,
  goals text, results text,
  status text NOT NULL DEFAULT 'planejada',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.campaign_partners (
  campaign_id uuid NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
  PRIMARY KEY (campaign_id, partner_id)
);
CREATE INDEX campaign_partners_partner_idx ON public.campaign_partners(partner_id);
CREATE TABLE public.partner_deliverables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
  campaign_id uuid REFERENCES public.campaigns(id) ON DELETE SET NULL,
  content_type text NOT NULL,
  due_date date,
  done_date date,
  post_url text,
  evidence_url text,
  notes text,
  status text NOT NULL DEFAULT 'pendente',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX partner_deliverables_partner_idx ON public.partner_deliverables(partner_id);
CREATE INDEX partner_deliverables_campaign_idx ON public.partner_deliverables(campaign_id);
CREATE TABLE public.partner_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
  campaign_id uuid REFERENCES public.campaigns(id) ON DELETE SET NULL,
  kind text NOT NULL DEFAULT 'contrato',
  amount numeric NOT NULL,
  due_date date,
  paid_at date,
  receipt_url text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX partner_payments_partner_idx ON public.partner_payments(partner_id);
CREATE INDEX partner_payments_campaign_idx ON public.partner_payments(campaign_id);
CREATE TABLE public.tracked_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  destination_url text NOT NULL,
  partner_id uuid REFERENCES public.partners(id) ON DELETE SET NULL,
  campaign_id uuid REFERENCES public.campaigns(id) ON DELETE SET NULL,
  segment text, product text, channel text, content_type text,
  utm jsonb NOT NULL DEFAULT '{}'::jsonb,
  expires_at timestamptz,
  status text NOT NULL DEFAULT 'ativo',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tracked_links_partner_idx ON public.tracked_links(partner_id);
CREATE INDEX tracked_links_campaign_idx ON public.tracked_links(campaign_id);
CREATE TABLE public.tracked_link_destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  link_id uuid NOT NULL REFERENCES public.tracked_links(id) ON DELETE CASCADE,
  destination_url text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tracked_link_destinations_link_idx ON public.tracked_link_destinations(link_id);
CREATE TABLE public.link_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  link_id uuid NOT NULL REFERENCES public.tracked_links(id) ON DELETE CASCADE,
  partner_id uuid, campaign_id uuid,
  visitor_id text, session_id text,
  referrer text, device text, browser text,
  destination_url text,
  utm jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_bot boolean NOT NULL DEFAULT false,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX link_clicks_link_idx ON public.link_clicks(link_id, created_at DESC);
CREATE INDEX link_clicks_partner_idx ON public.link_clicks(partner_id);
CREATE INDEX link_clicks_campaign_idx ON public.link_clicks(campaign_id);

DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['partners','campaigns','campaign_partners','partner_deliverables','partner_payments','tracked_links','tracked_link_destinations','link_clicks'] LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY "Admins manage %s" ON public.%I FOR ALL TO authenticated USING ((select public.has_role((select auth.uid()), ''admin''))) WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')))', t, t);
  END LOOP;
END $$;

CREATE TRIGGER t_partners_updated BEFORE UPDATE ON public.partners FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER t_campaigns_updated BEFORE UPDATE ON public.campaigns FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER t_tracked_links_updated BEFORE UPDATE ON public.tracked_links FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Validação de slug/destino e histórico de destino
CREATE OR REPLACE FUNCTION public.validate_tracked_link()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
DECLARE host text;
BEGIN
  NEW.slug := lower(trim(NEW.slug));
  IF NEW.slug !~ '^[a-z0-9][a-z0-9-]{1,59}$' THEN RAISE EXCEPTION 'invalid_slug'; END IF;
  NEW.destination_url := trim(NEW.destination_url);
  IF NEW.destination_url LIKE '/%' AND NEW.destination_url NOT LIKE '//%' THEN
    NULL;
  ELSIF NEW.destination_url ~* '^https://' THEN
    host := lower(substring(NEW.destination_url from '^https://([^/:?#]+)'));
    IF host IS NULL OR NOT (host IN ('mercurygestora.com.br','www.mercurygestora.com.br','wa.me','api.whatsapp.com','mercurynexus.com.br','www.mercurynexus.com.br','instagram.com','www.instagram.com')
       OR host LIKE '%.mercurygestora.com.br' OR host LIKE '%.lovable.app') THEN
      RAISE EXCEPTION 'destination_not_allowed';
    END IF;
  ELSE
    RAISE EXCEPTION 'destination_not_allowed';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER t_tracked_links_validate BEFORE INSERT OR UPDATE ON public.tracked_links FOR EACH ROW EXECUTE FUNCTION public.validate_tracked_link();

CREATE OR REPLACE FUNCTION public.log_tracked_link_destination()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.destination_url IS DISTINCT FROM OLD.destination_url THEN
    INSERT INTO public.tracked_link_destinations(link_id, destination_url) VALUES (NEW.id, NEW.destination_url);
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER t_tracked_links_history AFTER INSERT OR UPDATE ON public.tracked_links FOR EACH ROW EXECUTE FUNCTION public.log_tracked_link_destination();

-- Resolução pública do link: registra clique e devolve destino
CREATE OR REPLACE FUNCTION public.resolve_tracked_link(_slug text, _visitor text, _session text, _referrer text, _ua text, _utm jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE l public.tracked_links; bot boolean; dev text; br text; ua text := lower(coalesce(_ua,''));
BEGIN
  SELECT * INTO l FROM public.tracked_links WHERE slug = lower(trim(_slug));
  IF NOT FOUND OR l.status <> 'ativo' OR (l.expires_at IS NOT NULL AND l.expires_at < now()) THEN
    RETURN NULL;
  END IF;
  bot := ua = '' OR ua ~ '(bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|preview|headless|python|curl|wget|lighthouse)';
  dev := CASE WHEN ua ~ '(ipad|tablet)' THEN 'tablet' WHEN ua ~ '(mobi|android|iphone)' THEN 'mobile' ELSE 'desktop' END;
  br := CASE WHEN ua ~ 'edg/' THEN 'Edge' WHEN ua ~ 'instagram' THEN 'Instagram' WHEN ua ~ 'fban|fbav' THEN 'Facebook' WHEN ua ~ 'chrome|crios' THEN 'Chrome' WHEN ua ~ 'firefox|fxios' THEN 'Firefox' WHEN ua ~ 'safari' THEN 'Safari' ELSE 'Outro' END;
  INSERT INTO public.link_clicks(link_id, partner_id, campaign_id, visitor_id, session_id, referrer, device, browser, destination_url, utm, is_bot, is_admin)
  VALUES (l.id, l.partner_id, l.campaign_id, left(_visitor,64), left(_session,64), left(_referrer,300), dev, br, l.destination_url,
          coalesce(_utm,'{}'::jsonb), bot, coalesce(public.has_role(auth.uid(),'admin'), false));
  RETURN jsonb_build_object('destination', l.destination_url, 'utm', l.utm, 'link_id', l.id, 'partner_id', l.partner_id, 'campaign_id', l.campaign_id, 'slug', l.slug);
END $$;
REVOKE EXECUTE ON FUNCTION public.resolve_tracked_link(text,text,text,text,text,jsonb) FROM public;
GRANT EXECUTE ON FUNCTION public.resolve_tracked_link(text,text,text,text,text,jsonb) TO anon, authenticated, service_role;