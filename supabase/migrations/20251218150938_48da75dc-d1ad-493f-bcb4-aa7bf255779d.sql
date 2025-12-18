-- Add contact info display fields to contact_settings
ALTER TABLE public.contact_settings 
ADD COLUMN IF NOT EXISTS display_email text DEFAULT 'info@eastside.agency',
ADD COLUMN IF NOT EXISTS display_phone text DEFAULT '+39 02 1234567',
ADD COLUMN IF NOT EXISTS display_address_line1 text DEFAULT 'Via Roma 123',
ADD COLUMN IF NOT EXISTS display_address_line2 text DEFAULT '00100 Roma, Italia';