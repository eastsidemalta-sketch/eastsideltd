import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

interface FooterSettings {
  columns_count: number;
  copyright_text_it: string | null;
  copyright_text_en: string | null;
  copyright_text_fr: string | null;
  copyright_text_es: string | null;
  show_social_links: boolean;
}

interface FooterColumn {
  id: string;
  column_number: number;
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  content_type: string;
}

interface FooterLink {
  id: string;
  column_id: string;
  label_it: string;
  label_en: string | null;
  label_fr: string | null;
  label_es: string | null;
  url: string;
  display_order: number;
  is_visible: boolean;
}

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const [settings, setSettings] = useState<FooterSettings | null>(null);
  const [columns, setColumns] = useState<FooterColumn[]>([]);
  const [links, setLinks] = useState<FooterLink[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [settingsRes, columnsRes, linksRes] = await Promise.all([
        supabase.from('footer_settings').select('*').single(),
        supabase.from('footer_columns').select('*').order('column_number'),
        supabase.from('footer_links').select('*').eq('is_visible', true).order('display_order')
      ]);

      if (settingsRes.data) setSettings(settingsRes.data);
      if (columnsRes.data) setColumns(columnsRes.data);
      if (linksRes.data) setLinks(linksRes.data);
    };
    fetchData();
  }, []);

  const displayColumns = columns.slice(0, settings?.columns_count || 3);
  
  const copyrightText = settings?.[`copyright_text_${language}` as keyof FooterSettings] as string 
    || settings?.copyright_text_it 
    || `© ${new Date().getFullYear()} East Side. ${t('allRightsReserved')}`;

  // Fallback content if no columns configured
  const fallbackServices = [
    { label: language === 'it' ? 'Sviluppo Web' : 'Web Development', href: '/sviluppo-web' },
    { label: language === 'it' ? 'Marketing Digitale' : 'Digital Marketing', href: '/marketing-digitale' },
  ];

  const fallbackCompany = [
    { label: t('about'), href: '/chi-siamo' },
    { label: t('contact'), href: '/contatti' },
    { label: t('privacyPolicy'), href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookie' },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="premium-container py-10">
        <div className={`grid grid-cols-1 md:grid-cols-${settings?.columns_count || 3} gap-12 text-center md:text-left`} style={{ gridTemplateColumns: `repeat(${settings?.columns_count || 3}, minmax(0, 1fr))` }}>
          {displayColumns.length > 0 ? (
            displayColumns.map((column) => {
              const columnLinks = links.filter(l => l.column_id === column.id);
              const columnTitle = (column[`title_${language}` as keyof FooterColumn] as string) || column.title_it;

              return (
                <div key={column.id}>
                  {columnTitle && (
                    <h4 className="font-display font-semibold mb-6">{columnTitle}</h4>
                  )}
                  {column.content_type === 'links' && columnLinks.length > 0 && (
                    <ul className="space-y-3">
                      {columnLinks.map((link) => (
                        <li key={link.id}>
                          <Link 
                            to={link.url}
                            className="text-background/60 hover:text-background transition-colors text-sm"
                          >
                            {(link[`label_${language}` as keyof FooterLink] as string) || link.label_it}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {column.content_type === 'text' && (
                    <p className="text-background/60 max-w-md leading-relaxed">
                      {t('footerDescription')}
                    </p>
                  )}
                  {column.content_type === 'contact' && (
                    <div className="space-y-3">
                      <Link 
                        to="/contatti"
                        className="text-background/60 hover:text-background transition-colors text-sm block"
                      >
                        {t('contact')}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            // Fallback columns
            <>
              <div>
                <p className="text-background/60 max-w-md leading-relaxed">
                  {t('footerDescription')}
                </p>
              </div>
              <div>
                <h4 className="font-display font-semibold mb-6">{t('services')}</h4>
                <ul className="space-y-3">
                  {fallbackServices.map((item) => (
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
              <div>
                <h4 className="font-display font-semibold mb-6">{t('company')}</h4>
                <ul className="space-y-3">
                  {fallbackCompany.map((item) => (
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
            </>
          )}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-background/40 text-sm">
            {copyrightText}
          </p>
          <div className="flex gap-6">
            <Link to="/condizioni-generali" className="text-background/40 hover:text-background/60 transition-colors text-sm">
              {language === 'it' ? 'Condizioni Generali' : 
               language === 'en' ? 'Terms & Conditions' :
               language === 'fr' ? 'Conditions Générales' : 'Términos y Condiciones'}
            </Link>
            <Link to="/privacy" className="text-background/40 hover:text-background/60 transition-colors text-sm">
              Privacy Policy
            </Link>
            <button 
              onClick={() => (window as any).openCookiePreferences?.()}
              className="text-background/40 hover:text-background/60 transition-colors text-sm"
            >
              {language === 'it' ? 'Gestisci cookie' : 
               language === 'en' ? 'Manage cookies' :
               language === 'fr' ? 'Gérer les cookies' : 'Gestionar cookies'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
