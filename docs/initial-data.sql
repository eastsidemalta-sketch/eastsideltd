-- =====================================================
-- EASTSIDE WEBSITE - INITIAL DATA
-- Esegui questo script DOPO database-schema.sql
-- =====================================================

-- =====================================================
-- SITE SETTINGS
-- =====================================================

INSERT INTO public.site_settings (
  site_name,
  admin_email,
  admin_url_slug,
  timezone,
  default_language,
  active_languages,
  maintenance_mode
) VALUES (
  'EastSide',
  'admin@eastside.it',
  'admin',
  'Europe/Rome',
  'it',
  ARRAY['it', 'en', 'fr', 'es']::site_language[],
  false
);

-- =====================================================
-- HEADER SETTINGS
-- =====================================================

INSERT INTO public.header_settings (
  show_language_selector
) VALUES (
  true
);

-- Header Menu Items
INSERT INTO public.header_menu_items (label_it, label_en, label_fr, label_es, url, display_order, is_visible) VALUES
  ('Home', 'Home', 'Accueil', 'Inicio', '/', 1, true),
  ('Sviluppo Web', 'Web Development', 'Développement Web', 'Desarrollo Web', '/sviluppo-web', 2, true),
  ('Marketing Digitale', 'Digital Marketing', 'Marketing Digital', 'Marketing Digital', '/marketing-digitale', 3, true),
  ('Chi Siamo', 'About Us', 'À Propos', 'Quiénes Somos', '/chi-siamo', 4, true),
  ('Contatti', 'Contact', 'Contact', 'Contacto', '/contatti', 5, true);

-- =====================================================
-- FOOTER SETTINGS
-- =====================================================

INSERT INTO public.footer_settings (
  columns_count,
  show_social_links,
  copyright_text_it,
  copyright_text_en,
  copyright_text_fr,
  copyright_text_es
) VALUES (
  3,
  true,
  '© 2024 EastSide. Tutti i diritti riservati.',
  '© 2024 EastSide. All rights reserved.',
  '© 2024 EastSide. Tous droits réservés.',
  '© 2024 EastSide. Todos los derechos reservados.'
);

-- Footer Columns
INSERT INTO public.footer_columns (column_number, title_it, title_en, title_fr, title_es, content_type) VALUES
  (1, 'Navigazione', 'Navigation', 'Navigation', 'Navegación', 'links'),
  (2, 'Servizi', 'Services', 'Services', 'Servicios', 'links'),
  (3, 'Contatti', 'Contact', 'Contact', 'Contacto', 'links');

-- =====================================================
-- SOCIAL LINKS
-- =====================================================

INSERT INTO public.social_links (platform, url, display_order, is_visible) VALUES
  ('facebook', '', 1, false),
  ('instagram', '', 2, false),
  ('twitter', '', 3, false),
  ('linkedin', '', 4, false),
  ('youtube', '', 5, false);

-- =====================================================
-- CONTACT SETTINGS
-- =====================================================

INSERT INTO public.contact_settings (
  contact_email,
  show_name_field,
  show_phone_field,
  show_subject_field,
  show_message_field,
  enable_captcha
) VALUES (
  'info@eastside.it',
  true,
  true,
  true,
  true,
  false
);

-- =====================================================
-- COOKIE SETTINGS
-- =====================================================

INSERT INTO public.cookie_settings (
  privacy_policy_url,
  cookie_policy_url
) VALUES (
  '/pagina/privacy-policy',
  '/pagina/cookie-policy'
);

-- =====================================================
-- PAGES (struttura vuota per pagine ibride)
-- =====================================================

INSERT INTO public.pages (slug, title_it, title_en, title_fr, title_es, is_published) VALUES
  ('home', 'Home', 'Home', 'Accueil', 'Inicio', true),
  ('sviluppo-web', 'Sviluppo Web', 'Web Development', 'Développement Web', 'Desarrollo Web', true),
  ('marketing-digitale', 'Marketing Digitale', 'Digital Marketing', 'Marketing Digital', 'Marketing Digital', true),
  ('chi-siamo', 'Chi Siamo', 'About Us', 'À Propos', 'Quiénes Somos', true),
  ('contatti', 'Contatti', 'Contact', 'Contact', 'Contacto', true);
