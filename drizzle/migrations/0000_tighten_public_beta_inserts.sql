DROP POLICY IF EXISTS "Anyone can submit beta signup" ON public.beta_signups;
CREATE POLICY "Anyone can submit beta signup" ON public.beta_signups
FOR INSERT TO anon, authenticated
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
);

DROP POLICY IF EXISTS "Allow public inserts for beta feedback" ON public.beta_feedback;
CREATE POLICY "Allow public inserts for beta feedback" ON public.beta_feedback
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(beta_user_email) BETWEEN 3 AND 255
  AND beta_user_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (beta_user_name IS NULL OR char_length(beta_user_name) <= 200)
  AND char_length(feedback_type) BETWEEN 1 AND 50
  AND char_length(title) BETWEEN 1 AND 300
  AND char_length(description) BETWEEN 1 AND 10000
  AND (rating IS NULL OR rating BETWEEN 1 AND 5)
  AND (page_url IS NULL OR char_length(page_url) <= 2000)
);