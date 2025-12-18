import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layout, Database, Target, Smartphone, Zap, Shield } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import defaultHeroImage from '@/assets/hero-webdev-dashboard.jpg';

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

const WebDevelopmentPage: React.FC = () => {
  const { language } = useLanguage();
  const [pageMeta, setPageMeta] = useState<PageMeta | null>(null);

  useEffect(() => {
    const fetchMeta = async () => {
      const { data } = await supabase
        .from('pages')
        .select('title_it, title_en, title_fr, title_es, meta_description_it, meta_description_en, meta_description_fr, meta_description_es, featured_image_url')
        .eq('slug', 'sviluppo-web')
        .single();
      if (data) setPageMeta(data);
    };
    fetchMeta();
  }, []);

  const metaTitle = pageMeta?.[`title_${language}` as keyof PageMeta] as string || (language === 'it' ? 'Sviluppo Web' : language === 'fr' ? 'Développement Web' : language === 'es' ? 'Desarrollo Web' : 'Web Development');
  const metaDescription = pageMeta?.[`meta_description_${language}` as keyof PageMeta] as string || '';
  const heroImage = pageMeta?.featured_image_url || defaultHeroImage;
  const services = [
    {
      number: '01',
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
      number: '02',
      icon: Database,
      title: 'CRM',
      description: language === 'it'
        ? 'Applicativi per migliorare i tuoi processi aziendali.'
        : language === 'fr' ? 'Applications pour améliorer vos processus métier.'
        : language === 'es' ? 'Aplicaciones para mejorar tus procesos empresariales.'
        : 'Applications to improve your business processes.'
    },
    {
      number: '03',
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
      number: '04',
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
      number: '05',
      icon: Zap,
      title: 'Performance',
      description: language === 'it'
        ? 'Siti veloci e ottimizzati per garantire la migliore esperienza utente.'
        : language === 'fr' ? 'Sites rapides et optimisés pour garantir la meilleure expérience utilisateur.'
        : language === 'es' ? 'Sitios rápidos y optimizados para garantizar la mejor experiencia de usuario.'
        : 'Fast and optimized sites to ensure the best user experience.'
    },
    {
      number: '06',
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

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>
      <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-white -mt-[80px] md:-mt-[84px]">
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-0 min-h-[80vh]">
            {/* Left content area */}
            <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-12 lg:px-20 pb-8 lg:py-0 pt-24 lg:pt-32">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl xl:text-8xl text-black mb-8 leading-[1.05] tracking-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {language === 'it' 
                  ? <>Creiamo esperienze<br /><span className="italic text-red-600">digitali</span><br />memorabili</>
                  : language === 'fr' ? <>Nous créons des<br />expériences <span className="italic text-red-600">digitales</span><br />mémorables</>
                  : language === 'es' ? <>Creamos experiencias<br /><span className="italic text-red-600">digitales</span><br />memorables</>
                  : <>We create memorable<br /><span className="italic text-red-600">digital</span><br />experiences</>}
              </h1>
              
              <div className="max-w-lg mb-10 space-y-4">
                <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  {language === 'it'
                    ? "Progettiamo e sviluppiamo siti web e applicazioni che combinano design elegante, performance eccellenti e tecnologie all'avanguardia."
                    : language === 'fr' ? "Nous concevons et développons des sites web et applications qui combinent design élégant, performances excellentes et technologies de pointe."
                    : language === 'es' ? "Diseñamos y desarrollamos sitios web y aplicaciones que combinan diseño elegante, rendimiento excelente y tecnologías de vanguardia."
                    : 'We design and develop websites and applications that combine elegant design, excellent performance, and cutting-edge technologies.'}
                </p>
                <p className="font-serif text-xl md:text-2xl italic text-red-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  {language === 'it'
                    ? 'Design che converte.'
                    : language === 'fr' ? 'Design qui convertit.'
                    : language === 'es' ? 'Diseño que convierte.'
                    : 'Design that converts.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <Link 
                  to="/contatti" 
                  className="inline-flex items-center px-8 py-4 bg-black text-white font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-colors duration-300 group"
                >
                  {language === 'it' ? 'Richiedi una consulenza gratuita' : 
                   language === 'fr' ? 'Demander une consultation gratuite' :
                   language === 'es' ? 'Solicita una consulta gratuita' : 'Request a free consultation'}
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right side - image area */}
            <div className="hidden lg:block lg:col-span-5 relative overflow-hidden pt-32 bg-white">
              <img 
                src={heroImage} 
                alt="Web development workspace"
                className="w-full h-full object-contain min-h-[75vh] scale-110 mix-blend-multiply brightness-105 contrast-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight mb-4">
              {language === 'it' ? 'Strategie che funzionano' : 
               language === 'fr' ? 'Des stratégies qui fonctionnent' :
               language === 'es' ? 'Estrategias que funcionan' : 'Strategies that work'}
            </h2>
            <p className="text-black/70 text-lg">
              {language === 'it' ? 'Tutto ciò che serve per far crescere il tuo brand online' : 
               language === 'fr' ? 'Tout ce dont vous avez besoin pour développer votre marque en ligne' :
               language === 'es' ? 'Todo lo que necesitas para hacer crecer tu marca en línea' : 'Everything you need to grow your brand online'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black/10">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 md:p-10 border-r border-b border-black/10 group hover:bg-gray-50 transition-colors"
              >
                <span className="font-serif text-4xl text-black/10 group-hover:text-red-600/30 transition-colors">
                  {service.number}
                </span>
                <div className="mt-4">
                  <div className="flex items-center gap-3 mb-3">
                    <service.icon className="w-5 h-5 text-red-600" />
                    <h3 className="text-lg font-semibold text-black">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-black/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-4xl mx-auto text-center">
          <div className="w-12 h-[2px] bg-red-600 mx-auto mb-8" />
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-6">
            {language === 'it' ? 'Hai un progetto in mente?' : 
             language === 'fr' ? 'Vous avez un projet en tête?' :
             language === 'es' ? '¿Tienes un proyecto en mente?' : 'Have a project in mind?'}
          </h2>
          <p className="text-black/60 mb-10 max-w-xl mx-auto">
            {language === 'it'
              ? 'Raccontaci la tua idea e insieme troveremo la soluzione migliore per realizzarla.'
              : language === 'fr' ? 'Parlez-nous de votre idée et ensemble nous trouverons la meilleure solution pour la réaliser.'
              : language === 'es' ? 'Cuéntanos tu idea y juntos encontraremos la mejor solución para realizarla.'
              : "Tell us your idea and together we'll find the best solution to make it happen."}
          </p>
          <Link 
            to="/contatti" 
            className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-medium text-sm tracking-wider uppercase hover:bg-black transition-colors duration-300 group"
          >
            {language === 'it' ? 'Contattaci' : 
             language === 'fr' ? 'Contactez-nous' :
             language === 'es' ? 'Contáctanos' : 'Contact us'}
            <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
    </>
  );
};

export default WebDevelopmentPage;
