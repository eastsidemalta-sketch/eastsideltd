import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import logoEastside from '@/assets/logo-eastside.jpg';

const services = [
  { label: 'Email Marketing', href: '/servizi/email-marketing' },
  { label: 'SMS Advertising', href: '/servizi/sms-advertising' },
  { label: 'Push Notifications', href: '/servizi/push-notifications' },
  { label: 'Native Ads', href: '/servizi/native-ads' },
  { label: 'Facebook Ads', href: '/servizi/facebook-ads' },
  { label: 'Google Ads', href: '/servizi/google-ads' },
];

const company = [
  { label: 'Chi Siamo', href: '/chi-siamo' },
  { label: 'Contatti', href: '/contatti' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cookie Policy', href: '/cookie' },
];

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background">
      <div className="premium-container py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block">
              <img src={logoEastside} alt="East Side" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-6 text-background/60 max-w-md leading-relaxed">
              Agenzia di web marketing specializzata in performance marketing e strategie di acquisizione multi-canale.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-6">Servizi</h4>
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
            <h4 className="font-display font-semibold mb-6">Azienda</h4>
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
