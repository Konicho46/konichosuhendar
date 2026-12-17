DROP POLICY IF EXISTS "profile public" ON public.profile;
REVOKE ALL PRIVILEGES ON TABLE public.profile FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.profile TO authenticated;

CREATE OR REPLACE VIEW public.public_profile WITH (security_invoker = false) AS
SELECT id, name, headline, intro, bio, philosophy, profile_image_url, location, updated_at
FROM public.profile;

CREATE OR REPLACE VIEW public.public_contact WITH (security_invoker = false) AS
SELECT email
FROM public.profile;

REVOKE ALL PRIVILEGES ON TABLE public.public_profile FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.public_profile TO anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.public_contact FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.public_contact TO anon, authenticated;