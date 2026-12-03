import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { BETA_PARTICIPANT_LIMIT } from "@/components/landing/betaOffer";

/**
 * Reads how many beta participants have been approved.
 * The database exposes only a count — no names, emails or answers.
 */
export const useBetaCapacity = () => {
  const [filled, setFilled] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc("beta_participant_count");
    if (!error && typeof data === "number") setFilled(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const isFull = filled !== null && filled >= BETA_PARTICIPANT_LIMIT;

  return {
    filled,
    limit: BETA_PARTICIPANT_LIMIT,
    remaining: filled === null ? null : Math.max(0, BETA_PARTICIPANT_LIMIT - filled),
    isFull,
    loading,
    refresh: load,
  };
};
