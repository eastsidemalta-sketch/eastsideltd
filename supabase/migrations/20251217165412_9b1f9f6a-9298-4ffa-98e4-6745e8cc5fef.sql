-- Add maintenance mode fields to site_settings
ALTER TABLE public.site_settings 
ADD COLUMN IF NOT EXISTS maintenance_mode boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS maintenance_message_it text DEFAULT 'Il sito è attualmente in manutenzione. Torneremo presto online.',
ADD COLUMN IF NOT EXISTS maintenance_message_en text DEFAULT 'The site is currently under maintenance. We will be back online soon.',
ADD COLUMN IF NOT EXISTS maintenance_message_fr text DEFAULT 'Le site est actuellement en maintenance. Nous serons bientôt de retour en ligne.',
ADD COLUMN IF NOT EXISTS maintenance_message_es text DEFAULT 'El sitio está actualmente en mantenimiento. Volveremos pronto en línea.';