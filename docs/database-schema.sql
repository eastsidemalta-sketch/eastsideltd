-- =====================================================
-- EASTSIDE WEBSITE - DATABASE SCHEMA
-- Versione: 1.0
-- Data: 2024
-- =====================================================

-- =====================================================
-- ENUM TYPES
-- =====================================================

CREATE TYPE public.app_role AS ENUM ('super_admin', 'admin', 'editor', 'viewer');
CREATE TYPE public.site_language AS ENUM ('it', 'en', 'fr', 'es');

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to check if user has a specific role
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role IN ('super_admin', 'admin')
  )
$$;

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Function to handle new user signup (creates profile)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name');
  RETURN NEW;
END;
$$;

-- =====================================================
-- TABLES
-- =====================================================

-- User Roles
CREATE TABLE public.user_roles (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  role app_role NOT NULL DEFAULT 'viewer',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Profiles
CREATE TABLE public.profiles (
  id uuid NOT NULL PRIMARY KEY,
  email text NOT NULL,
  full_name text,
  first_name text,
  last_name text,
  avatar_url text,
  preferred_language site_language DEFAULT 'it',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Site Settings
CREATE TABLE public.site_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  site_name text NOT NULL DEFAULT 'My Site',
  site_logo_url text,
  admin_email text NOT NULL,
  admin_url_slug text NOT NULL DEFAULT 'pannello',
  timezone text NOT NULL DEFAULT 'Europe/Rome',
  default_language site_language NOT NULL DEFAULT 'it',
  active_languages site_language[] NOT NULL DEFAULT ARRAY['it'::site_language],
  maintenance_mode boolean DEFAULT false,
  maintenance_message_it text DEFAULT 'Il sito è attualmente in manutenzione. Torneremo presto online.',
  maintenance_message_en text DEFAULT 'The site is currently under maintenance. We will be back online soon.',
  maintenance_message_fr text DEFAULT 'Le site est actuellement en maintenance. Nous serons bientôt de retour en ligne.',
  maintenance_message_es text DEFAULT 'El sitio está actualmente en mantenimiento. Volveremos pronto en línea.',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Pages
CREATE TABLE public.pages (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  author_id uuid,
  title_it text,
  title_en text,
  title_fr text,
  title_es text,
  content_it text,
  content_en text,
  content_fr text,
  content_es text,
  meta_description_it text,
  meta_description_en text,
  meta_description_fr text,
  meta_description_es text,
  featured_image_url text,
  is_published boolean DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Page Versions (for version history)
CREATE TABLE public.page_versions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_id uuid NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  version_number integer NOT NULL DEFAULT 1,
  slug text NOT NULL,
  title_it text,
  title_en text,
  title_fr text,
  title_es text,
  content_it text,
  content_en text,
  content_fr text,
  content_es text,
  meta_description_it text,
  meta_description_en text,
  meta_description_fr text,
  meta_description_es text,
  featured_image_url text,
  is_published boolean DEFAULT false,
  created_by uuid,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Page Views (analytics)
CREATE TABLE public.page_views (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_path text NOT NULL,
  page_title text,
  visitor_id text,
  referrer text,
  user_agent text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Header Settings
CREATE TABLE public.header_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  logo_url text,
  show_language_selector boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Header Menu Items
CREATE TABLE public.header_menu_items (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  label_it text NOT NULL,
  label_en text,
  label_fr text,
  label_es text,
  url text NOT NULL,
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Footer Settings
CREATE TABLE public.footer_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  columns_count integer DEFAULT 3,
  show_social_links boolean DEFAULT true,
  copyright_text_it text,
  copyright_text_en text,
  copyright_text_fr text,
  copyright_text_es text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Footer Columns
CREATE TABLE public.footer_columns (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  column_number integer NOT NULL,
  title_it text,
  title_en text,
  title_fr text,
  title_es text,
  content_type text NOT NULL DEFAULT 'links',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Footer Links
CREATE TABLE public.footer_links (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  column_id uuid REFERENCES public.footer_columns(id) ON DELETE CASCADE,
  label_it text NOT NULL,
  label_en text,
  label_fr text,
  label_es text,
  url text NOT NULL,
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Social Links
CREATE TABLE public.social_links (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  platform text NOT NULL,
  url text NOT NULL DEFAULT '',
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Contact Settings
CREATE TABLE public.contact_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  contact_email text NOT NULL,
  show_name_field boolean DEFAULT true,
  show_phone_field boolean DEFAULT true,
  show_subject_field boolean DEFAULT true,
  show_message_field boolean DEFAULT true,
  enable_captcha boolean DEFAULT true,
  success_message_it text DEFAULT 'Grazie per averci contattato!',
  success_message_en text DEFAULT 'Thank you for contacting us!',
  success_message_fr text DEFAULT 'Merci de nous avoir contactés!',
  success_message_es text DEFAULT '¡Gracias por contactarnos!',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Contact Submissions
CREATE TABLE public.contact_submissions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  email text NOT NULL,
  phone text,
  subject text,
  message text,
  is_read boolean DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Cookie Settings
CREATE TABLE public.cookie_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  banner_text_it text DEFAULT 'Questo sito utilizza i cookie per migliorare la tua esperienza.',
  banner_text_en text DEFAULT 'This site uses cookies to improve your experience.',
  banner_text_fr text DEFAULT 'Ce site utilise des cookies pour améliorer votre expérience.',
  banner_text_es text DEFAULT 'Este sitio utiliza cookies para mejorar tu experiencia.',
  privacy_policy_url text,
  cookie_policy_url text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update timestamps triggers
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_pages_updated_at
  BEFORE UPDATE ON public.pages
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_header_settings_updated_at
  BEFORE UPDATE ON public.header_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_header_menu_items_updated_at
  BEFORE UPDATE ON public.header_menu_items
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_footer_settings_updated_at
  BEFORE UPDATE ON public.footer_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_footer_columns_updated_at
  BEFORE UPDATE ON public.footer_columns
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_footer_links_updated_at
  BEFORE UPDATE ON public.footer_links
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_social_links_updated_at
  BEFORE UPDATE ON public.social_links
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_contact_settings_updated_at
  BEFORE UPDATE ON public.contact_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_cookie_settings_updated_at
  BEFORE UPDATE ON public.cookie_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.header_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.header_menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cookie_settings ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- RLS POLICIES
-- =====================================================

-- User Roles
CREATE POLICY "Admins can manage user roles" ON public.user_roles
  FOR ALL USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- Profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING ((auth.uid() = id) OR is_admin(auth.uid()));

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Site Settings
CREATE POLICY "Admins can view site settings" ON public.site_settings
  FOR SELECT USING (is_admin(auth.uid()));

CREATE POLICY "Admins can insert site settings" ON public.site_settings
  FOR INSERT WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "Admins can update site settings" ON public.site_settings
  FOR UPDATE USING (is_admin(auth.uid()));

-- Pages
CREATE POLICY "Anyone can view published pages" ON public.pages
  FOR SELECT USING ((is_published = true) OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage pages" ON public.pages
  FOR ALL USING (is_admin(auth.uid()) OR has_role(auth.uid(), 'editor'));

-- Page Versions
CREATE POLICY "Super admins can view page versions" ON public.page_versions
  FOR SELECT USING (has_role(auth.uid(), 'super_admin'));

CREATE POLICY "Admins can insert page versions" ON public.page_versions
  FOR INSERT WITH CHECK (is_admin(auth.uid()) OR has_role(auth.uid(), 'editor'));

CREATE POLICY "Super admins can delete page versions" ON public.page_versions
  FOR DELETE USING (has_role(auth.uid(), 'super_admin'));

-- Page Views
CREATE POLICY "Anyone can insert page views" ON public.page_views
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view page views" ON public.page_views
  FOR SELECT USING (is_admin(auth.uid()));

-- Header Settings
CREATE POLICY "Anyone can view header settings" ON public.header_settings
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage header settings" ON public.header_settings
  FOR ALL USING (is_admin(auth.uid()));

-- Header Menu Items
CREATE POLICY "Anyone can view visible menu items" ON public.header_menu_items
  FOR SELECT USING ((is_visible = true) OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage menu items" ON public.header_menu_items
  FOR ALL USING (is_admin(auth.uid()));

-- Footer Settings
CREATE POLICY "Anyone can view footer settings" ON public.footer_settings
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage footer settings" ON public.footer_settings
  FOR ALL USING (is_admin(auth.uid()));

-- Footer Columns
CREATE POLICY "Anyone can view footer columns" ON public.footer_columns
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage footer columns" ON public.footer_columns
  FOR ALL USING (is_admin(auth.uid()));

-- Footer Links
CREATE POLICY "Anyone can view visible footer links" ON public.footer_links
  FOR SELECT USING ((is_visible = true) OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage footer links" ON public.footer_links
  FOR ALL USING (is_admin(auth.uid()));

-- Social Links
CREATE POLICY "Anyone can view visible social links" ON public.social_links
  FOR SELECT USING ((is_visible = true) OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage social links" ON public.social_links
  FOR ALL USING (is_admin(auth.uid()));

-- Contact Settings
CREATE POLICY "Admins can manage contact settings" ON public.contact_settings
  FOR ALL USING (is_admin(auth.uid()));

-- Contact Submissions
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view contact submissions" ON public.contact_submissions
  FOR SELECT USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update contact submissions" ON public.contact_submissions
  FOR UPDATE USING (is_admin(auth.uid()));

-- Cookie Settings
CREATE POLICY "Anyone can view cookie settings" ON public.cookie_settings
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage cookie settings" ON public.cookie_settings
  FOR ALL USING (is_admin(auth.uid()));

-- =====================================================
-- STORAGE BUCKETS
-- =====================================================

-- Create site-images bucket (run this via Supabase dashboard or API)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('site-images', 'site-images', true);

-- Storage policies for site-images bucket
-- CREATE POLICY "Anyone can view site images" ON storage.objects
--   FOR SELECT USING (bucket_id = 'site-images');

-- CREATE POLICY "Admins can upload site images" ON storage.objects
--   FOR INSERT WITH CHECK (bucket_id = 'site-images' AND is_admin(auth.uid()));

-- CREATE POLICY "Admins can update site images" ON storage.objects
--   FOR UPDATE USING (bucket_id = 'site-images' AND is_admin(auth.uid()));

-- CREATE POLICY "Admins can delete site images" ON storage.objects
--   FOR DELETE USING (bucket_id = 'site-images' AND is_admin(auth.uid()));
