CREATE OR REPLACE FUNCTION public.beta_participant_count()
RETURNS bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT count(*) FROM public.beta_signups WHERE status = 'approved'
$$;

COMMENT ON FUNCTION public.beta_participant_count() IS 'Number of approved beta participants; used for the public places-filled display and the 70-participant cap.';

REVOKE EXECUTE ON FUNCTION public.beta_participant_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.beta_participant_count() TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Anyone can submit beta signup" ON public.beta_signups;

CREATE POLICY "Anyone can submit beta signup"
ON public.beta_signups
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND admin_notes IS NULL
  AND approved_at IS NULL
  AND approved_by IS NULL
  AND converted_user_id IS NULL
  AND accepted_beta_terms = true
  AND accepted_privacy_policy = true
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(name) BETWEEN 1 AND 200
  AND (current_approach IS NULL OR char_length(current_approach) <= 5000)
  AND (goals_expectations IS NULL OR char_length(goals_expectations) <= 5000)
  AND public.beta_participant_count() < 70
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.beta_signups TO anon, authenticated, service_role;