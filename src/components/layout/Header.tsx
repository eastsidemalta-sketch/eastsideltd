import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/i18n/translations';
import { supabase } from '@/integrations/supabase/client';
import logoEastside from '@/assets/logo-eastside.jpg';
import 'flag-icons/css/flag-icons.min.css';

const languageFlags: Record<Language, { code: string; name: string }> = {
  it: { code: 'it', name: 'Italiano' },
  en: { code: 'gb', name: 'English' },
  fr: { code: 'fr', name: 'Français' },
  es: { code: 'es', name: 'Español' },
};

interface HeaderSettings {
  show_language_selector: boolean;
}

interface SiteSettings {
  site_logo_url: string | null;
}

interface MenuItem {
  id: string;
  label_it: string;
  label_en: string | null;
  label_fr: string | null;
  label_es: string | null;
  url: string;
  display_order: number;
  is_visible: boolean;
}

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t, language, setLanguage, availableLanguages } = useLanguage();
  const [settings, setSettings] = useState<HeaderSettings | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [settingsRes, siteSettingsRes, itemsRes] = await Promise.all([
        supabase.from('header_settings').select('show_language_selector').single(),
        supabase.from('site_settings').select('site_logo_url').maybeSingle(),
        supabase.from('header_menu_items').select('*').eq('is_visible', true).order('display_order')
      ]);

      if (settingsRes.data) setSettings(settingsRes.data);
      if (siteSettingsRes.data) setSiteSettings(siteSettingsRes.data);
      if (itemsRes.data) setMenuItems(itemsRes.data);
    };
    fetchData();
  }, []);

  const navLinks = menuItems.map(item => ({
    href: item.url,
    label: (item[`label_${language}` as keyof MenuItem] as string) || item.label_it
  }));

  // Fallback to hardcoded links if no menu items loaded
  const fallbackLinks = [
    { href: '/', label: t('home') },
    { href: '/sviluppo-web', label: t('webDevelopment') },
    { href: '/marketing-digitale', label: t('digitalMarketing') },
    { href: '/chi-siamo', label: t('about') },
    { href: '/contatti', label: t('contact') },
  ];

  const displayLinks = navLinks.length > 0 ? navLinks : fallbackLinks;
  const showLanguageSelector = settings?.show_language_selector ?? true;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="premium-container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={siteSettings?.site_logo_url || logoEastside} alt="East Side" className="h-20 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {displayLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium tracking-[0.12em] uppercase transition-colors hover:text-red-600 ${
                  location.pathname === link.href 
                    ? 'text-red-600' 
                    : 'text-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            {showLanguageSelector && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="px-2 hover:bg-muted focus-visible:ring-0 focus-visible:ring-offset-0"
                  >
                    <span className={`fi fi-${languageFlags[language].code}`} style={{ fontSize: '1.25rem' }}></span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[160px] bg-background border border-border shadow-lg">
                  {availableLanguages.map((lang) => (
                    <DropdownMenuItem
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`font-medium flex items-center gap-3 cursor-pointer ${language === lang ? 'text-primary bg-primary/5' : ''}`}
                    >
                      <span className={`fi fi-${languageFlags[lang].code}`} style={{ fontSize: '1.25rem' }}></span>
                      <span>{languageFlags[lang].name}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              {displayLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium tracking-[0.12em] uppercase py-2 transition-colors hover:text-red-600 ${
                    location.pathname === link.href 
                      ? 'text-red-600' 
                      : 'text-black'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                to="/contatti"
                onClick={() => setIsOpen(false)}
                className="mt-4 inline-flex items-center justify-center px-6 py-3 bg-foreground text-background font-medium"
              >
                {t('contactUs')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
