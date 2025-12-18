import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import defaultHeroImage from '@/assets/hero-marketing-dashboard.jpg';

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

const DigitalMarketingPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [pageMeta, setPageMeta] = useState<PageMeta | null>(null);

  useEffect(() => {
    const fetchMeta = async () => {
      const { data } = await supabase
        .from('pages')
        .select('title_it, title_en, title_fr, title_es, meta_description_it, meta_description_en, meta_description_fr, meta_description_es, featured_image_url')
        .eq('slug', 'marketing-digitale')
        .single();
      if (data) setPageMeta(data);
    };
    fetchMeta();
  }, []);

  const metaTitle = pageMeta?.[`title_${language}` as keyof PageMeta] as string || (language === 'it' ? 'Marketing Digitale' : language === 'fr' ? 'Marketing Digital' : language === 'es' ? 'Marketing Digital' : 'Digital Marketing');
  const metaDescription = pageMeta?.[`meta_description_${language}` as keyof PageMeta] as string || '';
  const heroImage = pageMeta?.featured_image_url || defaultHeroImage;

  const services = [
    {
      number: '01',
      icon: Mail,
      title: t('emailMarketing'),
      description: t('emailMarketingDesc'),
      slug: 'email-marketing'
    },
    {
      number: '02',
      icon: MessageSquare,
      title: t('smsAdvertising'),
      description: t('smsAdvertisingDesc'),
      slug: 'sms-advertising'
    },
    {
      number: '03',
      icon: Bell,
      title: t('pushNotifications'),
      description: t('pushNotificationsDesc'),
      slug: 'push-notifications'
    },
    {
      number: '04',
      icon: Layout,
      title: t('nativeAds'),
      description: language === 'it' 
        ? "Pubblicità integrata nei contenuti per un'esperienza utente non invasiva via Taboola, Outbrain e Mgid."
        : language === 'fr' ? "Publicité intégrée au contenu pour une expérience utilisateur non invasive via Taboola, Outbrain et Mgid."
        : language === 'es' ? "Publicidad integrada en el contenido para una experiencia de usuario no invasiva vía Taboola, Outbrain y Mgid."
        : 'Advertising integrated into content for a non-invasive user experience via Taboola, Outbrain and Mgid.',
      slug: 'native-ads'
    },
    {
      number: '05',
      icon: Facebook,
      title: t('facebookAds'),
      description: t('facebookAdsDesc'),
      slug: 'facebook-ads'
    },
    {
      number: '06',
      icon: Search,
      title: t('googleAds'),
      description: t('googleAdsDesc'),
      slug: 'google-ads'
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
                  ? <>Performance<br /><span className="italic text-red-600">marketing</span><br />che converte</>
                  : language === 'fr' ? <>Performance<br /><span className="italic text-red-600">marketing</span><br />qui convertit</>
                  : language === 'es' ? <>Performance<br /><span className="italic text-red-600">marketing</span><br />que convierte</>
                  : <>Performance<br /><span className="italic text-red-600">marketing</span><br />that converts</>}
              </h1>
              
              <div className="max-w-lg mb-10 space-y-4">
                <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  {language === 'it'
                    ? 'Strategie di acquisizione multi-canale per raggiungere il tuo pubblico ideale e trasformare ogni interazione in risultati misurabili.'
                    : language === 'fr' ? "Stratégies d'acquisition multi-canal pour atteindre votre audience idéale et transformer chaque interaction en résultats mesurables."
                    : language === 'es' ? 'Estrategias de adquisición multicanal para alcanzar tu audiencia ideal y transformar cada interacción en resultados medibles.'
                    : 'Multi-channel acquisition strategies to reach your ideal audience and turn every interaction into measurable results.'}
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
                <Link 
                  to="/contatti" 
                  className="inline-flex items-center px-8 py-4 bg-black text-white font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-colors duration-300 group"
                >
                  {language === 'it' ? 'Richiedi una consulenza' : 
                   language === 'fr' ? 'Demander une consultation' :
                   language === 'es' ? 'Solicitar una consulta' : 'Request a consultation'}
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right side - image area */}
            <div className="hidden lg:block lg:col-span-5 relative overflow-hidden pt-32 bg-white">
              <img 
                src={heroImage} 
                alt="Digital marketing multichannel advertising"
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
              {language === 'it' ? 'Dove il tuo brand prende vita' : 
               language === 'fr' ? 'Où votre marque prend vie' :
               language === 'es' ? 'Donde tu marca cobra vida' : 'Where your brand comes to life'}
            </h2>
            <p className="text-black/70 text-lg">
              {language === 'it' ? 'Campagne multicanale progettate per valorizzare il tuo brand e generare crescita misurabile' : 
               language === 'fr' ? 'Campagnes multicanales conçues pour valoriser votre marque et générer une croissance mesurable' :
               language === 'es' ? 'Campañas multicanal diseñadas para potenciar tu marca y generar crecimiento medible' : 'Multichannel campaigns designed to enhance your brand and generate measurable growth'}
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
      <section className="py-20 md:py-32 bg-white border-t border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-4xl mx-auto text-center">
          <div className="w-12 h-[2px] bg-red-600 mx-auto mb-8" />
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-6">
            {language === 'it' ? 'Pronto a scalare il tuo business?' : 
             language === 'fr' ? 'Prêt à développer votre entreprise?' :
             language === 'es' ? '¿Listo para escalar tu negocio?' : 'Ready to scale your business?'}
          </h2>
          <p className="text-black/60 mb-10 max-w-xl mx-auto">
            {language === 'it'
              ? 'Contattaci per una consulenza gratuita. Analizzeremo insieme le migliori strategie per raggiungere i tuoi obiettivi.'
              : language === 'fr' ? 'Contactez-nous pour une consultation gratuite. Nous analyserons ensemble les meilleures stratégies pour atteindre vos objectifs.'
              : language === 'es' ? 'Contáctanos para una consulta gratuita. Analizaremos juntos las mejores estrategias para alcanzar tus objetivos.'
              : "Contact us for a free consultation. We'll analyze together the best strategies to achieve your goals."}
          </p>
          <Link 
            to="/contatti" 
            className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-medium text-sm tracking-wider uppercase hover:bg-black transition-colors duration-300 group"
          >
            {language === 'it' ? 'Richiedi una consulenza' : 
             language === 'fr' ? 'Demander une consultation' :
             language === 'es' ? 'Solicitar una consulta' : 'Request a consultation'}
            <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
    </>
  );
};

export default DigitalMarketingPage;
