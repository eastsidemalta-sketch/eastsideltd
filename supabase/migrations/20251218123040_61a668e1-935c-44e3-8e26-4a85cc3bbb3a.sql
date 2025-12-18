-- Create page_versions table to store version history
CREATE TABLE public.page_versions (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    page_id UUID NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL DEFAULT 1,
    
    -- Snapshot of page data
    slug TEXT NOT NULL,
    title_it TEXT,
    title_en TEXT,
    title_fr TEXT,
    title_es TEXT,
    content_it TEXT,
    content_en TEXT,
    content_fr TEXT,
    content_es TEXT,
    meta_description_it TEXT,
    meta_description_en TEXT,
    meta_description_fr TEXT,
    meta_description_es TEXT,
    featured_image_url TEXT,
    is_published BOOLEAN DEFAULT false,
    
    -- Metadata
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    
    UNIQUE(page_id, version_number)
);

-- Enable RLS
ALTER TABLE public.page_versions ENABLE ROW LEVEL SECURITY;

-- Only super_admin can view and manage page versions
CREATE POLICY "Super admins can view page versions"
ON public.page_versions
FOR SELECT
USING (has_role(auth.uid(), 'super_admin'));

CREATE POLICY "Super admins can delete page versions"
ON public.page_versions
FOR DELETE
USING (has_role(auth.uid(), 'super_admin'));

-- Admins and editors can insert versions (when saving pages)
CREATE POLICY "Admins can insert page versions"
ON public.page_versions
FOR INSERT
WITH CHECK (is_admin(auth.uid()) OR has_role(auth.uid(), 'editor'));

-- Create index for faster queries
CREATE INDEX idx_page_versions_page_id ON public.page_versions(page_id);
CREATE INDEX idx_page_versions_created_at ON public.page_versions(created_at DESC);