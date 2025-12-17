import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search, Database, Target, Smartphone, Zap, Shield } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import heroImage from '@/assets/hero-homepage-white.jpg';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  const webServices = [
    {
      icon: Layout,
      title: language === 'it' ? 'Siti Web Corporate' : 'Corporate Websites',
      description: language === 'it' 
        ? 'Siti web professionali che rappresentano al meglio la tua azienda e i tuoi valori.'
        : 'Professional websites that best represent your company and values.'
    },
    {
      icon: Database,
      title: language === 'it' ? 'CRM' : 'CRM',
      description: language === 'it'
        ? 'Applicativi per migliorare i tuoi processi aziendali.'
        : 'Applications to improve your business processes.'
    },
    {
      icon: Target,
      title: language === 'it' ? 'Landing Page' : 'Landing Pages',
      description: language === 'it'
        ? 'Pagine di conversione per campagne marketing.'
        : 'Conversion pages for marketing campaigns.'
    },
    {
      icon: Smartphone,
      title: language === 'it' ? 'Design Responsive' : 'Responsive Design',
      description: language === 'it'
        ? 'Interfacce ottimizzate per ogni dispositivo, dal desktop allo smartphone.'
        : 'Interfaces optimized for every device, from desktop to smartphone.'
    },
    {
      icon: Zap,
      title: language === 'it' ? 'Performance' : 'Performance',
      description: language === 'it'
        ? 'Siti veloci e ottimizzati per garantire la migliore esperienza utente.'
        : 'Fast and optimized sites to ensure the best user experience.'
    },
    {
      icon: Shield,
      title: language === 'it' ? 'Sicurezza' : 'Security',
      description: language === 'it'
        ? 'Implementazioni sicure con le migliori pratiche di cybersecurity.'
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
                  : <>Performance<br />Marketing <span className="italic text-red-600">&</span><br />Website Development</>}
              </h1>
              
              {/* Description */}
              <div className="max-w-lg mb-10 space-y-4">
                <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  {language === 'it' 
                    ? 'Siti, strategie e performance: tutto per far crescere il tuo business.'
                    : 'Sites, strategies and performance: everything to grow your business.'}
                </p>
                <p className="font-serif text-xl md:text-2xl italic text-red-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  {language === 'it'
                    ? 'Meno promesse. Più numeri.'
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
      <section className="pt-24 md:pt-32 pb-8 md:pb-12 bg-white border-t border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black tracking-tight mb-4">
              {language === 'it' ? 'Strategie che funzionano' : 'Strategies that work'}
            </h2>
            <p className="text-black/70 text-lg max-w-2xl mx-auto">
              {language === 'it' 
                ? 'Strategie digitali integrate per crescita reale e misurabile.'
                : 'Integrated digital strategies for real and measurable growth.'}
            </p>
          </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight">
                {language === 'it' ? 'Sviluppo Web' : 'Web Development'}
              </h2>
            </div>
            <Link to="/sviluppo-web" className="mt-4 md:mt-0 inline-flex items-center text-sm font-medium tracking-wider uppercase text-black hover:text-red-600 transition-colors group">
              {language === 'it' ? 'Scopri di più' : 'Learn more'}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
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
      <section className="py-16 md:py-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight">
                {language === 'it' ? 'Marketing Digitale' : 'Digital Marketing'}
              </h2>
            </div>
            <Link to="/marketing-digitale" className="mt-4 md:mt-0 inline-flex items-center text-sm font-medium tracking-wider uppercase text-black hover:text-red-600 transition-colors group">
              {language === 'it' ? 'Scopri di più' : 'Learn more'}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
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

      {/* Stats Section - Vesper Style */}
      <section className="py-24 md:py-32 bg-black text-white relative">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-red-600" />
        
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="font-serif text-4xl md:text-5xl lg:text-6xl mb-3 text-white group-hover:text-red-500 transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-white/50 font-sans font-light uppercase tracking-[0.2em] text-[10px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Vesper Style */}
      <section className="py-24 md:py-32 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-4xl mx-auto text-center">
          <div className="w-12 h-[2px] bg-red-600 mx-auto mb-8" />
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
  );
};

export default HomePage;