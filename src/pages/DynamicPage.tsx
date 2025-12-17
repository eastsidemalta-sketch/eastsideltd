import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { it, enUS, fr, es } from 'date-fns/locale';
import { Helmet } from 'react-helmet-async';

interface PageData {
  id: string;
  slug: string;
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
  featured_image_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

const locales = { it, en: enUS, fr, es };

const DynamicPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchPage();
    }
  }, [slug]);

  const fetchPage = async () => {
    try {
      const { data, error } = await supabase
        .from('pages')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .maybeSingle();

      if (error) throw error;
      
      if (data) {
        setPage(data);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error('Error fetching page:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const getLocalizedField = (fieldPrefix: string) => {
    if (!page) return '';
    const field = `${fieldPrefix}_${language}` as keyof PageData;
    return (page[field] as string) || (page[`${fieldPrefix}_it` as keyof PageData] as string) || '';
  };

  // Parse inline formatting (bold, italic)
  const parseInlineFormatting = (text: string): React.ReactNode => {
    // Bold: **text**
    // Italic: *text*
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Check for bold first
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      const italicMatch = remaining.match(/(?<!\*)\*([^*]+?)\*(?!\*)/);

      if (boldMatch && (!italicMatch || boldMatch.index! <= italicMatch.index!)) {
        if (boldMatch.index! > 0) {
          parts.push(remaining.substring(0, boldMatch.index!));
        }
        parts.push(<strong key={`bold-${key++}`} className="font-bold">{boldMatch[1]}</strong>);
        remaining = remaining.substring(boldMatch.index! + boldMatch[0].length);
      } else if (italicMatch) {
        if (italicMatch.index! > 0) {
          parts.push(remaining.substring(0, italicMatch.index!));
        }
        parts.push(<em key={`italic-${key++}`} className="italic">{italicMatch[1]}</em>);
        remaining = remaining.substring(italicMatch.index! + italicMatch[0].length);
      } else {
        parts.push(remaining);
        break;
      }
    }

    return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts;
  };

  // Parse content with images and formatting
  const renderContent = (content: string) => {
    const parts: React.ReactNode[] = [];
    const lines = content.split('\n');
    let key = 0;
    let inList = false;
    let listItems: React.ReactNode[] = [];
    let listType: 'ul' | 'ol' = 'ul';

    const flushList = () => {
      if (listItems.length > 0) {
        if (listType === 'ul') {
          parts.push(<ul key={`list-${key++}`} className="list-disc list-inside mb-4 space-y-1">{listItems}</ul>);
        } else {
          parts.push(<ol key={`list-${key++}`} className="list-decimal list-inside mb-4 space-y-1">{listItems}</ol>);
        }
        listItems = [];
        inList = false;
      }
    };

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) {
        flushList();
        continue;
      }

      // Check for image with optional formatting: ![alt|size:medium|align:center](url)
      const imageMatch = trimmedLine.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imageMatch) {
        flushList();
        
        // Parse formatting options from alt text
        const altParts = imageMatch[1].split('|');
        const altText = altParts[0];
        let imageSize = 'full';
        let imageAlign = 'center';
        
        for (let i = 1; i < altParts.length; i++) {
          const part = altParts[i].trim();
          if (part.startsWith('size:')) {
            imageSize = part.substring(5);
          } else if (part.startsWith('align:')) {
            imageAlign = part.substring(6);
          }
        }
        
        // Determine CSS classes based on formatting
        const sizeClasses = 
          imageSize === 'small' ? 'max-w-[25%]' :
          imageSize === 'medium' ? 'max-w-[50%]' :
          imageSize === 'large' ? 'max-w-[75%]' : 'w-full';
        
        const alignClasses = 
          imageAlign === 'left' ? 'mr-auto' :
          imageAlign === 'right' ? 'ml-auto' : 'mx-auto';
        
        parts.push(
          <figure key={`img-${key++}`} className={`my-8 ${
            imageAlign === 'left' ? 'text-left' : 
            imageAlign === 'right' ? 'text-right' : 'text-center'
          }`}>
            <img
              src={imageMatch[2]}
              alt={altText}
              className={`rounded-xl shadow-lg ${sizeClasses} ${alignClasses}`}
            />
            {altText && (
              <figcaption className="text-sm text-muted-foreground mt-2 italic">
                {altText}
              </figcaption>
            )}
          </figure>
        );
        continue;
      }

      // Check for headings
      if (trimmedLine.startsWith('### ')) {
        flushList();
        parts.push(
          <h3 key={`h3-${key++}`} className="text-xl font-display font-semibold text-foreground mt-6 mb-3">
            {parseInlineFormatting(trimmedLine.substring(4))}
          </h3>
        );
        continue;
      }
      if (trimmedLine.startsWith('## ')) {
        flushList();
        parts.push(
          <h2 key={`h2-${key++}`} className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">
            {parseInlineFormatting(trimmedLine.substring(3))}
          </h2>
        );
        continue;
      }
      if (trimmedLine.startsWith('# ')) {
        flushList();
        parts.push(
          <h1 key={`h1-${key++}`} className="text-3xl font-display font-bold text-foreground mt-8 mb-4">
            {parseInlineFormatting(trimmedLine.substring(2))}
          </h1>
        );
        continue;
      }

      // Check for blockquote
      if (trimmedLine.startsWith('> ')) {
        flushList();
        parts.push(
          <blockquote key={`quote-${key++}`} className="border-l-4 border-primary/50 pl-4 py-2 my-4 text-muted-foreground italic bg-muted/30 rounded-r-lg">
            {parseInlineFormatting(trimmedLine.substring(2))}
          </blockquote>
        );
        continue;
      }

      // Check for unordered list
      if (trimmedLine.startsWith('- ')) {
        if (!inList || listType !== 'ul') {
          flushList();
          inList = true;
          listType = 'ul';
        }
        listItems.push(
          <li key={`li-${key++}`} className="text-foreground/90">
            {parseInlineFormatting(trimmedLine.substring(2))}
          </li>
        );
        continue;
      }

      // Check for ordered list
      const orderedMatch = trimmedLine.match(/^\d+\.\s/);
      if (orderedMatch) {
        if (!inList || listType !== 'ol') {
          flushList();
          inList = true;
          listType = 'ol';
        }
        listItems.push(
          <li key={`li-${key++}`} className="text-foreground/90">
            {parseInlineFormatting(trimmedLine.substring(orderedMatch[0].length))}
          </li>
        );
        continue;
      }

      // Regular paragraph
      flushList();
      parts.push(
        <p key={`p-${key++}`} className="text-foreground/90 leading-relaxed mb-4">
          {parseInlineFormatting(trimmedLine)}
        </p>
      );
    }

    flushList();
    return parts;
  };

  if (loading) {
    return (
      <div className="py-20">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="animate-pulse space-y-4 max-w-4xl mx-auto">
            <div className="h-10 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/4"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !page) {
    return (
      <div className="py-20">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            {language === 'it' ? 'Pagina non trovata' :
             language === 'en' ? 'Page not found' :
             language === 'fr' ? 'Page non trouvée' :
             'Página no encontrada'}
          </h1>
          <p className="text-muted-foreground mb-8">
            {language === 'it' ? 'La pagina che stai cercando non esiste o non è più disponibile.' :
             language === 'en' ? 'The page you are looking for does not exist or is no longer available.' :
             language === 'fr' ? 'La page que vous recherchez n\'existe pas ou n\'est plus disponible.' :
             'La página que busca no existe o ya no está disponible.'}
          </p>
          <Link to="/">
            <Button className="btn-primary gap-2">
              <ArrowLeft className="w-4 h-4" />
              {language === 'it' ? 'Torna alla Home' :
               language === 'en' ? 'Back to Home' :
               language === 'fr' ? 'Retour à l\'accueil' :
               'Volver al inicio'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const title = getLocalizedField('title');
  const content = getLocalizedField('content');
  const metaDescription = getLocalizedField('meta_description');

  return (
    <>
      <Helmet>
        <title>{title}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
        {page.featured_image_url && <meta property="og:image" content={page.featured_image_url} />}
      </Helmet>

      <article className="py-20">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* Back button */}
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              {language === 'it' ? 'Torna alla Home' :
               language === 'en' ? 'Back to Home' :
               language === 'fr' ? 'Retour à l\'accueil' :
               'Volver al inicio'}
            </Link>

            {/* Featured Image */}
            {page.featured_image_url && (
              <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
                <img
                  src={page.featured_image_url}
                  alt={title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            )}

            {/* Header */}
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                {title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={page.created_at}>
                    {format(new Date(page.created_at), 'dd MMMM yyyy', {
                      locale: locales[language as keyof typeof locales] || locales.en
                    })}
                  </time>
                </div>
              </div>
            </header>

            {/* Content */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {renderContent(content)}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default DynamicPage;
