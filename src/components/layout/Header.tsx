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
    <header className="sticky top-0 z-40 w-full bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <span className="text-primary font-bold text-lg group-hover:text-primary-foreground transition-colors duration-300">ES</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xl text-foreground tracking-tight">EAST</span>
              <span className="font-display font-bold text-xl text-primary tracking-tight">SIDE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="nav-link link-underline text-sm font-semibold uppercase tracking-wider">{t('home')}</Link>
            <Link to="/chi-siamo" className="nav-link link-underline text-sm font-semibold uppercase tracking-wider">{t('about')}</Link>
            <Link to="/servizi" className="nav-link link-underline text-sm font-semibold uppercase tracking-wider">{t('services')}</Link>
            <Link to="/contatti" className="nav-link link-underline text-sm font-semibold uppercase tracking-wider">{t('contact')}</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 hover:text-primary">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline uppercase font-semibold text-xs">{language}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[140px]">
                {availableLanguages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`font-medium ${language === lang ? 'text-primary bg-primary/5' : ''}`}
                  >
                    {languageNames[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* CTA Button - Desktop only */}
            <Button size="sm" className="hidden lg:flex btn-primary font-semibold" asChild>
              <Link to="/contatti">{t('contactUs')}</Link>
            </Button>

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
          <nav className="md:hidden py-6 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              <Link 
                to="/" 
                className="px-4 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors" 
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link 
                to="/chi-siamo" 
                className="px-4 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors" 
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link 
                to="/servizi" 
                className="px-4 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors" 
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('services')}
              </Link>
              <Link 
                to="/contatti" 
                className="px-4 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors" 
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('contact')}
              </Link>
              <div className="pt-4 px-4">
                <Button className="w-full btn-primary font-semibold" asChild>
                  <Link to="/contatti" onClick={() => setMobileMenuOpen(false)}>
                    {t('contactUs')}
                  </Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
