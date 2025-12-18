-- Add show_lastname_field to contact_settings
ALTER TABLE public.contact_settings
ADD COLUMN IF NOT EXISTS show_lastname_field boolean DEFAULT true;

-- Add last_name to contact_submissions
ALTER TABLE public.contact_submissions
ADD COLUMN IF NOT EXISTS last_name text;