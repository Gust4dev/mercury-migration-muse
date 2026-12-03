ALTER TABLE public.indexnow_state ADD COLUMN deferred_until timestamptz;
CREATE FUNCTION public.indexnow_defer() RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE delay_seconds integer; due timestamptz;
BEGIN
SELECT min(next_attempt_at) INTO due FROM public.indexnow_queue WHERE revision>sent_revision AND attempts<8;
IF due IS NULL THEN RETURN 0; END IF;
SELECT greatest(due,coalesce(next_allowed_at,now())) INTO due FROM public.indexnow_state WHERE id=1;
delay_seconds:=least(120,greatest(65,ceil(extract(epoch FROM (due-now())))::integer));
UPDATE public.indexnow_state SET deferred_until=now()+make_interval(secs=>delay_seconds+30) WHERE id=1 AND verification<>'blocked' AND (deferred_until IS NULL OR deferred_until<now());
IF FOUND THEN RETURN delay_seconds; END IF;
RETURN 0;
END $$;
REVOKE ALL ON FUNCTION public.indexnow_defer() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indexnow_defer() TO service_role;
CREATE FUNCTION public.indexnow_stats() RETURNS jsonb LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$
SELECT jsonb_build_object('totalSent',coalesce(sum(jsonb_array_length(urls)),0),'uniqueSent',(SELECT count(DISTINCT u.value) FROM public.indexnow_history h CROSS JOIN LATERAL jsonb_array_elements_text(h.urls) u(value) WHERE h.state IN ('accepted','verification_pending')),'lastSent',max(created_at)) FROM public.indexnow_history WHERE state IN ('accepted','verification_pending');
$$;
REVOKE ALL ON FUNCTION public.indexnow_stats() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indexnow_stats() TO service_role;