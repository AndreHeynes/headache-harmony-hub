ALTER TABLE public.beta_signups
  ADD COLUMN utm_source text CHECK (utm_source IS NULL OR char_length(utm_source) <= 200),
  ADD COLUMN utm_medium text CHECK (utm_medium IS NULL OR char_length(utm_medium) <= 200),
  ADD COLUMN utm_campaign text CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 200),
  ADD COLUMN utm_term text CHECK (utm_term IS NULL OR char_length(utm_term) <= 200),
  ADD COLUMN utm_content text CHECK (utm_content IS NULL OR char_length(utm_content) <= 200);