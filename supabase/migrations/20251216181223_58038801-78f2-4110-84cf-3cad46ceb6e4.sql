-- Drop existing table
DROP TABLE IF EXISTS public.social_links;

-- Create table
CREATE TABLE public.social_links (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  platform TEXT NOT NULL,
  url TEXT NOT NULL DEFAULT '',
  is_visible BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- Admins can manage
CREATE POLICY "Admins can manage social links" 
ON public.social_links FOR ALL 
USING (is_admin(auth.uid()));

-- Anyone can view visible links
CREATE POLICY "Anyone can view visible social links" 
ON public.social_links FOR SELECT 
USING ((is_visible = true) OR is_admin(auth.uid()));