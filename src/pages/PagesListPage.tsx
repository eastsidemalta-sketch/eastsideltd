import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { it, enUS, fr, es } from 'date-fns/locale';

interface PageData {
  id: string;
  slug: string;
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  meta_description_it: string | null;
  meta_description_en: string | null;
  meta_description_fr: string | null;
  meta_description_es: string | null;
  featured_image_url: string | null;
  created_at: string;
}

const locales = { it, en: enUS, fr, es };

const PagesListPage: React.FC = () => {
  const { language } = useLanguage();
  const [pages, setPages] = useState<PageData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const { data, error } = await supabase
        .from('pages')
        .select('id, slug, title_it, title_en, title_fr, title_es, meta_description_it, meta_description_en, meta_description_fr, meta_description_es, featured_image_url, created_at')
        .eq('is_published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPages(data || []);
    } catch (error) {
      console.error('Error fetching pages:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLocalizedField = (page: PageData, fieldPrefix: string) => {
    const field = `${fieldPrefix}_${language}` as keyof PageData;
    return (page[field] as string) || (page[`${fieldPrefix}_it` as keyof PageData] as string) || '';
  };

  if (loading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-8">
            <div className="h-10 bg-muted rounded w-1/3 mx-auto"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="h-48 bg-muted rounded-xl"></div>
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            {language === 'it' ? 'Le Nostre Pagine' :
             language === 'en' ? 'Our Pages' :
             language === 'fr' ? 'Nos Pages' :
             'Nuestras Páginas'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'it' ? 'Esplora i nostri contenuti e scopri di più su ciò che facciamo.' :
             language === 'en' ? 'Explore our content and learn more about what we do.' :
             language === 'fr' ? 'Explorez notre contenu et apprenez-en plus sur ce que nous faisons.' :
             'Explora nuestro contenido y aprende más sobre lo que hacemos.'}
          </p>
        </div>

        {/* Pages Grid */}
        {pages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {language === 'it' ? 'Nessuna pagina disponibile al momento.' :
               language === 'en' ? 'No pages available at the moment.' :
               language === 'fr' ? 'Aucune page disponible pour le moment.' :
               'No hay páginas disponibles en este momento.'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pages.map((page, index) => {
              const title = getLocalizedField(page, 'title');
              const description = getLocalizedField(page, 'meta_description');

              return (
                <Link
                  key={page.id}
                  to={`/pagina/${page.slug}`}
                  className="group card-elevated overflow-hidden hover:shadow-elegant transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-muted">
                    {page.featured_image_url ? (
                      <img
                        src={page.featured_image_url}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-4xl font-display font-bold text-primary/30">
                          {title.charAt(0) || 'P'}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3" />
                      <time dateTime={page.created_at}>
                        {format(new Date(page.created_at), 'dd MMM yyyy', {
                          locale: locales[language as keyof typeof locales] || locales.en
                        })}
                      </time>
                    </div>

                    <h2 className="text-xl font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {title || page.slug}
                    </h2>

                    {description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {description}
                      </p>
                    )}

                    <div className="flex items-center gap-2 text-sm font-medium text-primary">
                      {language === 'it' ? 'Leggi di più' :
                       language === 'en' ? 'Read more' :
                       language === 'fr' ? 'Lire plus' :
                       'Leer más'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PagesListPage;
