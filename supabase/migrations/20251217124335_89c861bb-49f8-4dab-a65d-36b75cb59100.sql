-- Add default_language column to site_settings
ALTER TABLE public.site_settings 
ADD COLUMN IF NOT EXISTS default_language site_language NOT NULL DEFAULT 'it';