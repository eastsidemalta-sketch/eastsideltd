import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import DOMPurify from 'dompurify';

interface PageData {
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  content_it: string | null;
  content_en: string | null;
  content_fr: string | null;
  content_es: string | null;
  meta_description_it: string | null;
  meta_description_en: string | null;
  meta_description_fr: string | null;
  meta_description_es: string | null;
}

const TermsPage: React.FC = () => {
  const { language } = useLanguage();
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      const { data } = await supabase
        .from('pages')
        .select('title_it, title_en, title_fr, title_es, content_it, content_en, content_fr, content_es, meta_description_it, meta_description_en, meta_description_fr, meta_description_es')
        .eq('slug', 'condizioni-generali')
        .eq('is_published', true)
        .single();
      
      if (data) setPageData(data);
      setLoading(false);
    };
    fetchPage();
  }, []);

  const getLocalizedField = (field: string) => {
    if (!pageData) return '';
    const localizedKey = `${field}_${language}` as keyof PageData;
    const italianKey = `${field}_it` as keyof PageData;
    return (pageData[localizedKey] || pageData[italianKey] || '') as string;
  };

  const title = getLocalizedField('title') || (language === 'it' ? 'Condizioni Generali di Vendita' : 'Terms and Conditions');
  const content = getLocalizedField('content');
  const metaDescription = getLocalizedField('meta_description') || title;

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="premium-container py-16 md:py-24">
          <div className="animate-pulse">
            <div className="h-12 bg-muted rounded w-1/2 mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
              <div className="h-4 bg-muted rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <title>{title} | EastSide Agency</title>
        <meta name="description" content={metaDescription} />
      </Helmet>

      <main className="min-h-screen bg-background">
        <div className="premium-container py-16 md:py-24">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
            {title}
          </h1>

          {content ? (
            <div 
              className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-foreground prose-p:text-foreground/80 prose-li:text-foreground/80 prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
            />
          ) : (
            <p className="text-muted-foreground">
              {language === 'it' ? 'Contenuto non disponibile.' : 'Content not available.'}
            </p>
          )}
        </div>
      </main>
    </>
  );
};

export default TermsPage;
