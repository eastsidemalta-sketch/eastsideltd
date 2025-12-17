import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search, Database, Target, Smartphone, Zap, Shield } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import heroImage from '@/assets/hero-homepage-white.jpg';

interface PageMeta {
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  meta_description_it: string | null;
  meta_description_en: string | null;
  meta_description_fr: string | null;
  meta_description_es: string | null;
  featured_image_url: string | null;
}

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();
  const [pageMeta, setPageMeta] = useState<PageMeta | null>(null);

  useEffect(() => {
    const fetchMeta = async () => {
      const { data } = await supabase
        .from('pages')
        .select('title_it, title_en, title_fr, title_es, meta_description_it, meta_description_en, meta_description_fr, meta_description_es, featured_image_url')
        .eq('slug', 'home')
        .single();
      if (data) setPageMeta(data);
    };
    fetchMeta();
  }, []);

  const metaTitle = pageMeta?.[`title_${language}` as keyof PageMeta] as string || 'Performance Marketing & Realizzazione Siti';
  const metaDescription = pageMeta?.[`meta_description_${language}` as keyof PageMeta] as string || '';
  const webServices = [
    {
      icon: Layout,
      title: language === 'it' ? 'Siti Web Corporate' : 
             language === 'fr' ? 'Sites Web Corporate' :
             language === 'es' ? 'Sitios Web Corporativos' : 'Corporate Websites',
      description: language === 'it' 
        ? 'Siti web professionali che rappresentano al meglio la tua azienda e i tuoi valori.'
        : language === 'fr' ? 'Sites web professionnels qui représentent au mieux votre entreprise et vos valeurs.'
        : language === 'es' ? 'Sitios web profesionales que representan mejor tu empresa y tus valores.'
        : 'Professional websites that best represent your company and values.'
    },
    {
      icon: Database,
      title: 'CRM',
      description: language === 'it'
        ? 'Applicativi per migliorare i tuoi processi aziendali.'
        : language === 'fr' ? 'Applications pour améliorer vos processus métier.'
        : language === 'es' ? 'Aplicaciones para mejorar tus procesos empresariales.'
        : 'Applications to improve your business processes.'
    },
    {
      icon: Target,
      title: language === 'it' ? 'Landing Page' : 
             language === 'fr' ? 'Pages de Destination' :
             language === 'es' ? 'Páginas de Aterrizaje' : 'Landing Pages',
      description: language === 'it'
        ? 'Pagine di conversione per campagne marketing.'
        : language === 'fr' ? 'Pages de conversion pour campagnes marketing.'
        : language === 'es' ? 'Páginas de conversión para campañas de marketing.'
        : 'Conversion pages for marketing campaigns.'
    },
    {
      icon: Smartphone,
      title: language === 'it' ? 'Design Responsive' : 
             language === 'fr' ? 'Design Responsive' :
             language === 'es' ? 'Diseño Responsive' : 'Responsive Design',
      description: language === 'it'
        ? 'Interfacce ottimizzate per ogni dispositivo, dal desktop allo smartphone.'
        : language === 'fr' ? 'Interfaces optimisées pour chaque appareil, du bureau au smartphone.'
        : language === 'es' ? 'Interfaces optimizadas para cada dispositivo, desde escritorio hasta smartphone.'
        : 'Interfaces optimized for every device, from desktop to smartphone.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: language === 'it'
        ? 'Siti veloci e ottimizzati per garantire la migliore esperienza utente.'
        : language === 'fr' ? 'Sites rapides et optimisés pour garantir la meilleure expérience utilisateur.'
        : language === 'es' ? 'Sitios rápidos y optimizados para garantizar la mejor experiencia de usuario.'
        : 'Fast and optimized sites to ensure the best user experience.'
    },
    {
      icon: Shield,
      title: language === 'it' ? 'Sicurezza' : 
             language === 'fr' ? 'Sécurité' :
             language === 'es' ? 'Seguridad' : 'Security',
      description: language === 'it'
        ? 'Implementazioni sicure con le migliori pratiche di cybersecurity.'
        : language === 'fr' ? 'Implémentations sécurisées avec les meilleures pratiques de cybersécurité.'
        : language === 'es' ? 'Implementaciones seguras con las mejores prácticas de ciberseguridad.'
        : 'Secure implementations with cybersecurity best practices.'
    }
  ];

  const marketingServices = [
    {
      icon: Mail,
      title: t('emailMarketing'),
      description: t('emailMarketingDesc')
    },
    {
      icon: MessageSquare,
      title: t('smsAdvertising'),
      description: t('smsAdvertisingDesc')
    },
    {
      icon: Bell,
      title: t('pushNotifications'),
      description: t('pushNotificationsDesc')
    },
    {
      icon: Layout,
      title: t('nativeAds'),
      description: language === 'it' 
        ? "Pubblicità integrata nei contenuti per un'esperienza utente non invasiva via Taboola, Outbrain e Mgid."
        : language === 'fr' ? "Publicité intégrée au contenu pour une expérience utilisateur non invasive via Taboola, Outbrain et Mgid."
        : language === 'es' ? "Publicidad integrada en el contenido para una experiencia de usuario no invasiva vía Taboola, Outbrain y Mgid."
        : 'Advertising integrated into content for a non-invasive user experience via Taboola, Outbrain and Mgid.'
    },
    {
      icon: Facebook,
      title: t('facebookAds'),
      description: t('facebookAdsDesc')
    },
    {
      icon: Search,
      title: t('googleAds'),
      description: t('googleAdsDesc')
    }
  ];

  const stats = [
    { value: '500M+', label: t('messagesSent') },
    { value: '98%', label: t('deliveryRate') },
    { value: '150+', label: t('activeClients') },
    { value: '12+', label: t('yearsExperience') }
  ];

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>
      <div className="min-h-screen bg-white">
      {/* Hero Section - Vesper Fashion Blog Style */}
      <section className="relative min-h-[80vh] flex items-center bg-white -mt-[80px] md:-mt-[84px]">
        {/* Grid layout for editorial feel */}
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-0 min-h-[80vh]">
            {/* Left content area */}
            <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-12 lg:px-20 pb-8 lg:py-0 pt-24 lg:pt-32">
              
              {/* Main Title - Bold editorial style */}
              
              {/* Main Title - Bold editorial style */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl xl:text-8xl text-black mb-8 leading-[1.05] tracking-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {language === 'it' 
                  ? <>Performance<br />Marketing <span className="italic text-red-600">&</span><br />Realizzazione Siti</>
                  : language === 'fr' ? <>Performance<br />Marketing <span className="italic text-red-600">&</span><br />Création de Sites</>
                  : language === 'es' ? <>Performance<br />Marketing <span className="italic text-red-600">&</span><br />Desarrollo Web</>
                  : <>Performance<br />Marketing <span className="italic text-red-600">&</span><br />Website Development</>}
              </h1>
              
              {/* Description */}
              <div className="max-w-lg mb-10 space-y-4">
                <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  {language === 'it' 
                    ? 'Siti, strategie e performance: tutto per far crescere il tuo business.'
                    : language === 'fr' ? 'Sites, stratégies et performance: tout pour développer votre entreprise.'
                    : language === 'es' ? 'Sitios, estrategias y rendimiento: todo para hacer crecer tu negocio.'
                    : 'Sites, strategies and performance: everything to grow your business.'}
                </p>
                <p className="font-serif text-xl md:text-2xl italic text-red-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  {language === 'it'
                    ? 'Meno promesse. Più numeri.'
                    : language === 'fr' ? 'Moins de promesses. Plus de chiffres.'
                    : language === 'es' ? 'Menos promesas. Más números.'
                    : 'Less promises. More numbers.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <Link to="/contatti" className="inline-flex items-center px-8 py-4 bg-black text-white font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-colors duration-300 group">
                  {t('startGettingResults')}
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right side - image area */}
            <div className="hidden lg:block lg:col-span-5 relative overflow-hidden pt-10 bg-white">
              <img 
                src={heroImage} 
                alt="Digital marketing agency workspace"
                className="w-full h-full object-contain min-h-[75vh] scale-110 mix-blend-multiply brightness-105 contrast-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strategies Section */}
      <section className="pt-24 md:pt-32 pb-4 md:pb-6 bg-white border-t border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black tracking-tight mb-4">
              {language === 'it' ? 'Strategie che funzionano' : 
               language === 'fr' ? 'Des stratégies qui fonctionnent' :
               language === 'es' ? 'Estrategias que funcionan' : 'Strategies that work'}
            </h2>
            <p className="text-black/70 text-lg max-w-2xl mx-auto">
              {language === 'it' 
                ? 'Strategie digitali integrate per crescita reale e misurabile.'
                : language === 'fr' ? 'Stratégies digitales intégrées pour une croissance réelle et mesurable.'
                : language === 'es' ? 'Estrategias digitales integradas para un crecimiento real y medible.'
                : 'Integrated digital strategies for real and measurable growth.'}
            </p>
          </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight">
              {language === 'it' ? 'Sviluppo Web' : 
               language === 'fr' ? 'Développement Web' :
               language === 'es' ? 'Desarrollo Web' : 'Web Development'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black/10">
            {webServices.map((service, index) => (
              <div
                key={index}
                className="p-8 md:p-10 border-r border-b border-black/10 group hover:bg-gray-50 transition-colors"
              >
                <service.icon className="w-8 h-8 text-red-600 mb-6" />
                <h3 className="text-lg font-semibold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Digitale Section */}
      <section className="pt-4 md:pt-6 pb-16 md:pb-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight">
              {language === 'it' ? 'Marketing Digitale' : 
               language === 'fr' ? 'Marketing Digital' :
               language === 'es' ? 'Marketing Digital' : 'Digital Marketing'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black/10">
            {marketingServices.map((service, index) => (
              <div
                key={index}
                className="p-8 md:p-10 border-r border-b border-black/10 group hover:bg-gray-50 transition-colors"
              >
                <service.icon className="w-8 h-8 text-red-600 mb-6" />
                <h3 className="text-lg font-semibold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Vesper Style */}
      <section className="py-8 md:py-10 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-4xl mx-auto text-center">
          <div className="w-12 h-[2px] bg-red-600 mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black mb-6 tracking-tight">
            {t('ctaTitle')}
          </h2>
          <p className="font-serif text-lg md:text-xl italic text-black/60 mx-auto mb-10 max-w-2xl">
            {t('ctaDescription')}
          </p>
          <Link to="/contatti" className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-medium text-sm tracking-wider uppercase hover:bg-black transition-colors duration-300 group">
            {t('requestConsultation')}
            <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
    </>
  );
};

export default HomePage;