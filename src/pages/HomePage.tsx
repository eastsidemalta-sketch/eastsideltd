import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    {
      number: '01',
      title: t('emailMarketing'),
      description: t('emailMarketingDesc'),
      icon: Mail,
      slug: 'email-marketing'
    },
    {
      number: '02',
      title: t('smsAdvertising'),
      description: t('smsAdvertisingDesc'),
      icon: MessageSquare,
      slug: 'sms-advertising'
    },
    {
      number: '03',
      title: t('pushNotifications'),
      description: t('pushNotificationsDesc'),
      icon: Bell,
      slug: 'push-notifications'
    },
    {
      number: '04',
      title: t('nativeAds'),
      description: t('nativeAdsDesc'),
      icon: Layout,
      slug: 'native-ads'
    },
    {
      number: '05',
      title: t('facebookAds'),
      description: t('facebookAdsDesc'),
      icon: Facebook,
      slug: 'facebook-ads'
    },
    {
      number: '06',
      title: t('googleAds'),
      description: t('googleAdsDesc'),
      icon: Search,
      slug: 'google-ads'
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
      <section className="relative min-h-[80vh] flex items-center bg-white -mt-10">
        {/* Grid layout for editorial feel */}
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-0 min-h-[80vh]">
            {/* Left content area */}
            <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-12 lg:px-20 pb-8 lg:py-0">
              {/* Top accent line */}
              <div className="w-16 h-[2px] bg-red-600 mb-2 animate-fade-in" />
              
              <p className="text-red-600 font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-6 animate-fade-in">
                {t('heroLabel')}
              </p>
              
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
                  {t('startNow')}
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/servizi" className="inline-flex items-center px-8 py-4 border-2 border-black text-black font-medium text-sm tracking-wider uppercase hover:bg-black hover:text-white transition-colors duration-300">
                  {t('ourServices')}
                </Link>
              </div>
            </div>

            {/* Right side - decorative area */}
            <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-gray-50 to-gray-100 items-center justify-center relative overflow-hidden">
              {/* Large decorative number */}
              <span className="font-serif text-[20rem] xl:text-[28rem] font-bold text-black/[0.03] absolute -right-20 -top-20 leading-none select-none">
                ES
              </span>
              {/* Vertical text */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2">
                <span className="font-sans text-xs tracking-[0.5em] uppercase text-black/30 writing-mode-vertical transform rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  East Side Marketing
                </span>
              </div>
              {/* Decorative accent */}
              <div className="absolute bottom-20 left-20 w-32 h-32 border-2 border-red-600/20" />
              <div className="absolute bottom-16 left-16 w-32 h-32 bg-red-600/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Vesper Style */}
      <section className="py-24 md:py-32 bg-white border-t border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <div className="w-12 h-[2px] bg-red-600 mb-6" />
              <p className="text-red-600 font-medium tracking-[0.4em] uppercase text-[10px] mb-4">
                {t('servicesLabel')}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black tracking-tight">
                {t('whatWeDo')}
              </h2>
            </div>
            <Link to="/servizi" className="mt-6 md:mt-0 inline-flex items-center text-sm font-medium tracking-wider uppercase text-black hover:text-red-600 transition-colors group">
              {t('allServices')}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black/10">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to={`/servizi/${service.slug}`}
                className="p-8 md:p-10 bg-white border-r border-b border-black/10 group transition-all duration-300 hover:bg-gray-50"
              >
                <span className="font-serif text-5xl text-black/10 group-hover:text-red-600/30 transition-colors">{service.number}</span>
                <div className="mt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="w-5 h-5 text-red-600" />
                    <h3 className="text-lg font-sans font-semibold text-black">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-black/60 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center text-xs font-medium tracking-wider uppercase text-red-600 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {t('learnMore')}
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </div>
                </div>
              </Link>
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
