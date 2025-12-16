import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import logoEastside from '@/assets/logo-eastside.jpg';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    { label: t('emailMarketing'), href: '/servizi/email-marketing' },
    { label: t('smsAdvertising'), href: '/servizi/sms-advertising' },
    { label: t('pushNotifications'), href: '/servizi/push-notifications' },
    { label: t('nativeAds'), href: '/servizi/native-ads' },
    { label: t('facebookAds'), href: '/servizi/facebook-ads' },
    { label: t('googleAds'), href: '/servizi/google-ads' },
  ];

  const company = [
    { label: t('about'), href: '/chi-siamo' },
    { label: t('contact'), href: '/contatti' },
    { label: t('privacyPolicy'), href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookie' },
  ];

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
