import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const usePartnerOptions = () => {
  const [partners, setPartners] = useState<{ value: string; label: string }[]>([]);
  const [campaigns, setCampaigns] = useState<{ value: string; label: string }[]>([]);
  useEffect(() => {
    supabase.from("partners").select("id,full_name,trade_name").order("full_name").then(({ data }) =>
      setPartners((data ?? []).map((p) => ({ value: p.id, label: p.trade_name || p.full_name }))));
    supabase.from("campaigns").select("id,name").order("name").then(({ data }) =>
      setCampaigns((data ?? []).map((c) => ({ value: c.id, label: c.name }))));
  }, []);
  return { partners, campaigns };
};
