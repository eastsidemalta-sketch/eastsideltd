-- Elimina tabella esistente
DROP TABLE IF EXISTS public.site_settings;

-- Crea enum per le lingue (se non esiste)
DO $$ BEGIN
  CREATE TYPE site_language AS ENUM ('it', 'en', 'fr', 'es');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Crea tabella site_settings
CREATE TABLE public.site_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  site_name TEXT NOT NULL DEFAULT 'My Site',
  site_logo_url TEXT,
  admin_email TEXT NOT NULL,
  admin_url_slug TEXT NOT NULL DEFAULT 'pannello',
  timezone TEXT NOT NULL DEFAULT 'Europe/Rome',
  active_languages site_language[] NOT NULL DEFAULT ARRAY['it']::site_language[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Abilita RLS
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Policy per admin
CREATE POLICY "Admins can view site settings" ON public.site_settings FOR SELECT USING (is_admin(auth.uid()));
CREATE POLICY "Admins can update site settings" ON public.site_settings FOR UPDATE USING (is_admin(auth.uid()));
CREATE POLICY "Admins can insert site settings" ON public.site_settings FOR INSERT WITH CHECK (is_admin(auth.uid()));