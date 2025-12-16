import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <span className="text-sidebar-primary-foreground font-bold text-sm">S</span>
              </div>
              <span className="font-display font-semibold text-lg">SiteVetrina</span>
            </Link>
            <p className="text-sm text-sidebar-foreground/70 max-w-md">
              La soluzione perfetta per creare siti vetrina professionali e moderni.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sidebar-foreground">Link Utili</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">{t('home')}</Link></li>
              <li><Link to="/chi-siamo" className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">{t('about')}</Link></li>
              <li><Link to="/servizi" className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">{t('services')}</Link></li>
              <li><Link to="/contatti" className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-sidebar-foreground">Social</h4>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-sidebar-accent rounded-lg hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-lg hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-lg hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-lg hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-sidebar-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-sidebar-foreground/60">
            © {currentYear} SiteVetrina. {t('allRightsReserved')}
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors">{t('privacyPolicy')}</Link>
            <Link to="/termini" className="text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors">{t('termsOfService')}</Link>
            <Link to="/admin" className="text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
