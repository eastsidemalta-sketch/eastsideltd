-- Header settings table
CREATE TABLE public.header_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  show_language_selector BOOLEAN DEFAULT true,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Header menu items
CREATE TABLE public.header_menu_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  label_it TEXT NOT NULL,
  label_en TEXT,
  label_fr TEXT,
  label_es TEXT,
  url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Footer settings table
CREATE TABLE public.footer_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  columns_count INTEGER DEFAULT 3,
  copyright_text_it TEXT,
  copyright_text_en TEXT,
  copyright_text_fr TEXT,
  copyright_text_es TEXT,
  show_social_links BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Footer columns content
CREATE TABLE public.footer_columns (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  column_number INTEGER NOT NULL,
  title_it TEXT,
  title_en TEXT,
  title_fr TEXT,
  title_es TEXT,
  content_type TEXT NOT NULL DEFAULT 'links', -- 'links', 'text', 'contact'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Footer column links
CREATE TABLE public.footer_links (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  column_id UUID REFERENCES public.footer_columns(id) ON DELETE CASCADE,
  label_it TEXT NOT NULL,
  label_en TEXT,
  label_fr TEXT,
  label_es TEXT,
  url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.header_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.header_menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_links ENABLE ROW LEVEL SECURITY;

-- RLS Policies for header_settings
CREATE POLICY "Anyone can view header settings" ON public.header_settings FOR SELECT USING (true);
CREATE POLICY "Admins can manage header settings" ON public.header_settings FOR ALL USING (is_admin(auth.uid()));

-- RLS Policies for header_menu_items
CREATE POLICY "Anyone can view visible menu items" ON public.header_menu_items FOR SELECT USING (is_visible = true OR is_admin(auth.uid()));
CREATE POLICY "Admins can manage menu items" ON public.header_menu_items FOR ALL USING (is_admin(auth.uid()));

-- RLS Policies for footer_settings
CREATE POLICY "Anyone can view footer settings" ON public.footer_settings FOR SELECT USING (true);
CREATE POLICY "Admins can manage footer settings" ON public.footer_settings FOR ALL USING (is_admin(auth.uid()));

-- RLS Policies for footer_columns
CREATE POLICY "Anyone can view footer columns" ON public.footer_columns FOR SELECT USING (true);
CREATE POLICY "Admins can manage footer columns" ON public.footer_columns FOR ALL USING (is_admin(auth.uid()));

-- RLS Policies for footer_links
CREATE POLICY "Anyone can view visible footer links" ON public.footer_links FOR SELECT USING (is_visible = true OR is_admin(auth.uid()));
CREATE POLICY "Admins can manage footer links" ON public.footer_links FOR ALL USING (is_admin(auth.uid()));

-- Insert default header settings
INSERT INTO public.header_settings (show_language_selector) VALUES (true);

-- Insert default menu items
INSERT INTO public.header_menu_items (label_it, label_en, label_fr, label_es, url, display_order) VALUES
('Home', 'Home', 'Accueil', 'Inicio', '/', 1),
('Sviluppo Web', 'Web Development', 'Développement Web', 'Desarrollo Web', '/sviluppo-web', 2),
('Marketing Digitale', 'Digital Marketing', 'Marketing Digital', 'Marketing Digital', '/marketing-digitale', 3),
('Chi Siamo', 'About Us', 'À Propos', 'Sobre Nosotros', '/chi-siamo', 4),
('Contatti', 'Contact', 'Contact', 'Contacto', '/contatti', 5);

-- Insert default footer settings
INSERT INTO public.footer_settings (columns_count, copyright_text_it, copyright_text_en, copyright_text_fr, copyright_text_es, show_social_links) VALUES
(3, '© 2024 EastSide. Tutti i diritti riservati.', '© 2024 EastSide. All rights reserved.', '© 2024 EastSide. Tous droits réservés.', '© 2024 EastSide. Todos los derechos reservados.', true);

-- Insert default footer columns
INSERT INTO public.footer_columns (column_number, title_it, title_en, title_fr, title_es, content_type) VALUES
(1, 'Servizi', 'Services', 'Services', 'Servicios', 'links'),
(2, 'Azienda', 'Company', 'Entreprise', 'Empresa', 'links'),
(3, 'Contatti', 'Contact', 'Contact', 'Contacto', 'contact');

-- Triggers for updated_at
CREATE TRIGGER update_header_settings_updated_at BEFORE UPDATE ON public.header_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_header_menu_items_updated_at BEFORE UPDATE ON public.header_menu_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_footer_settings_updated_at BEFORE UPDATE ON public.footer_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_footer_columns_updated_at BEFORE UPDATE ON public.footer_columns FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_footer_links_updated_at BEFORE UPDATE ON public.footer_links FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();