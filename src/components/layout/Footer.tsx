import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import logoEastside from '@/assets/logo-eastside.jpg';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    { label: language === 'it' ? 'Sviluppo Web' : 'Web Development', href: '/sviluppo-web' },
    { label: language === 'it' ? 'Marketing Digitale' : 'Digital Marketing', href: '/marketing-digitale' },
  ];

  const company = [
    { label: t('about'), href: '/chi-siamo' },
    { label: t('contact'), href: '/contatti' },
    { label: t('privacyPolicy'), href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookie' },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="premium-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand */}
          <div>
            <p className="text-background/60 max-w-md leading-relaxed">
              {t('footerDescription')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-6">{t('services')}</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.href}>
                  <Link 
                    to={item.href}
                    className="text-background/60 hover:text-background transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold mb-6">{t('company')}</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link 
                    to={item.href}
                    className="text-background/60 hover:text-background transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-background/40 text-sm">
            © {new Date().getFullYear()} East Side. {t('allRightsReserved')}
          </p>
          <div className="flex gap-6">
            <Link to="/admin" className="text-background/40 hover:text-background/60 transition-colors text-sm">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
