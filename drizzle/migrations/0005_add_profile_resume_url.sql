ALTER TABLE public.profile ADD COLUMN resume_url text;

CREATE OR REPLACE VIEW public.public_profile WITH (security_invoker = false) AS
SELECT id, name, headline, intro, bio, philosophy, profile_image_url, location, updated_at, resume_url
FROM public.profile;