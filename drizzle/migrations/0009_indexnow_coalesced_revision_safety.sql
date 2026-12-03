CREATE OR REPLACE FUNCTION public.indexnow_enqueue(_url text, _reason text, _hash text DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
IF _url !~ '^https://mercurygestora\.com\.br/([a-z0-9/-]*)$' OR _url ~ '/(admin|r|loja/(conta|carrinho|checkout|pedido))(/|$)' THEN RETURN; END IF;
INSERT INTO public.indexnow_queue(url,reason,content_hash) VALUES(_url,_reason,_hash)
ON CONFLICT(url) DO UPDATE SET revision=indexnow_queue.revision+1, reason=EXCLUDED.reason, content_hash=coalesce(EXCLUDED.content_hash,indexnow_queue.content_hash), attempts=0, next_attempt_at=now(), updated_at=now(), last_error=NULL
WHERE _hash IS NULL OR indexnow_queue.content_hash IS DISTINCT FROM _hash;
END $$;
CREATE OR REPLACE FUNCTION public.indexnow_claim() RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$
WITH claimed AS (UPDATE public.indexnow_state SET locked_until=now()+interval '90 seconds',next_allowed_at=now()+interval '60 seconds',deferred_until=NULL WHERE id=1 AND (locked_until IS NULL OR locked_until<now()) AND (next_allowed_at IS NULL OR next_allowed_at<now()) RETURNING id) SELECT EXISTS(SELECT 1 FROM claimed);
$$;