import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/i18n/translations';

const languageNames: Record<Language, string> = {
  it: 'Italiano',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { t, language, setLanguage, availableLanguages } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-display font-semibold text-lg text-foreground">SiteVetrina</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="nav-link text-sm font-medium">{t('home')}</Link>
            <Link to="/chi-siamo" className="nav-link text-sm font-medium">{t('about')}</Link>
            <Link to="/servizi" className="nav-link text-sm font-medium">{t('services')}</Link>
            <Link to="/pagine" className="nav-link text-sm font-medium">{t('pages')}</Link>
            <Link to="/contatti" className="nav-link text-sm font-medium">{t('contact')}</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline uppercase">{language}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {availableLanguages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={language === lang ? 'bg-accent/10' : ''}
                  >
                    {languageNames[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link to="/" className="px-2 py-2 nav-link text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>{t('home')}</Link>
              <Link to="/chi-siamo" className="px-2 py-2 nav-link text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>{t('about')}</Link>
              <Link to="/servizi" className="px-2 py-2 nav-link text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>{t('services')}</Link>
              <Link to="/pagine" className="px-2 py-2 nav-link text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>{t('pages')}</Link>
              <Link to="/contatti" className="px-2 py-2 nav-link text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>{t('contact')}</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
