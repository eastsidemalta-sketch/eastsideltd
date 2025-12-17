import React, { useState } from 'react';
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
import logoEastside from '@/assets/logo-eastside.jpg';
import 'flag-icons/css/flag-icons.min.css';

const languageFlags: Record<Language, { code: string; name: string }> = {
  it: { code: 'it', name: 'Italiano' },
  en: { code: 'gb', name: 'English' },
  fr: { code: 'fr', name: 'Français' },
  es: { code: 'es', name: 'Español' },
};

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t, language, setLanguage, availableLanguages } = useLanguage();

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/sviluppo-web', label: t('webDevelopment') },
    { href: '/marketing-digitale', label: t('digitalMarketing') },
    { href: '/chi-siamo', label: t('about') },
    { href: '/contatti', label: t('contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="premium-container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logoEastside} alt="East Side" className="h-20 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="px-2 hover:bg-muted">
                  <span className={`fi fi-${languageFlags[language].code} text-lg rounded-full overflow-hidden`} style={{ width: '24px', height: '18px', borderRadius: '9px' }}></span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[160px] bg-background border border-border shadow-lg">
                {availableLanguages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`font-medium flex items-center gap-3 cursor-pointer ${language === lang ? 'text-primary bg-primary/5' : ''}`}
                  >
                    <span className={`fi fi-${languageFlags[lang].code} overflow-hidden`} style={{ width: '24px', height: '18px', borderRadius: '9px' }}></span>
                    <span>{languageFlags[lang].name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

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
              {navLinks.map((link) => (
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
