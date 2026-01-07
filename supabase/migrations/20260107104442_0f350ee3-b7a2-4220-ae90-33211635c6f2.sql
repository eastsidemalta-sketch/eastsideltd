-- Fix: Convert restrictive SELECT policy to permissive for public access
-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Anyone can view contact settings" ON public.contact_settings;

-- Create a new PERMISSIVE policy (default behavior)
CREATE POLICY "Anyone can view contact settings"
ON public.contact_settings
FOR SELECT
TO public
USING (true);