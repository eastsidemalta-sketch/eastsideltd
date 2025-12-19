-- Add public SELECT access to contact_settings for displaying contact info on frontend
CREATE POLICY "Anyone can view contact settings" 
ON public.contact_settings 
FOR SELECT 
USING (true);