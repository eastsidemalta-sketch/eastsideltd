-- Add postal_code, city, country columns to contact_settings
ALTER TABLE public.contact_settings
ADD COLUMN IF NOT EXISTS display_postal_code text DEFAULT '00100',
ADD COLUMN IF NOT EXISTS display_city text DEFAULT 'Roma',
ADD COLUMN IF NOT EXISTS display_country text DEFAULT 'Italia';