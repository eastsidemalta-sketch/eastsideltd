import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const DigitalMarketingPage: React.FC = () => {
  const { t, language } = useLanguage();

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
      description: t('nativeAdsDesc'),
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

  const stats = [
    { value: '500M+', label: t('messagesSent') },
    { value: '98%', label: t('deliveryRate') },
    { value: '150+', label: t('activeClients') },
    { value: '12+', label: t('yearsExperience') }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-white border-b border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-[2px] bg-red-600 mb-6" />
              <p className="text-red-600 font-medium tracking-[0.3em] uppercase text-xs mb-4">
                {language === 'it' ? 'Marketing Digitale' : 'Digital Marketing'}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black mb-6 leading-tight">
                {language === 'it' 
                  ? <>Performance<br /><span className="italic text-red-600">marketing</span> che converte</>
                  : <>Performance<br /><span className="italic text-red-600">marketing</span> that converts</>}
              </h1>
              <p className="text-black/70 text-lg leading-relaxed mb-8 max-w-lg">
                {language === 'it'
                  ? 'Strategie di acquisizione multi-canale per raggiungere il tuo pubblico ideale e trasformare ogni interazione in risultati misurabili.'
                  : 'Multi-channel acquisition strategies to reach your ideal audience and turn every interaction into measurable results.'}
              </p>
              <Link 
                to="/contatti" 
                className="inline-flex items-center px-8 py-4 bg-black text-white font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-colors duration-300 group"
              >
                {language === 'it' ? 'Richiedi una consulenza' : 'Request a consultation'}
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="hidden lg:block relative">
              <div className="aspect-square bg-gray-100 relative">
                <span className="font-serif text-[10rem] font-bold text-black/[0.03] absolute right-0 top-1/2 -translate-y-1/2 leading-none select-none">
                  ROI
                </span>
                <div className="absolute top-10 right-10 w-24 h-24 border-2 border-red-600/30" />
                <div className="absolute top-6 right-6 w-24 h-24 bg-red-600/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black text-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-3xl md:text-4xl lg:text-5xl mb-2 text-white">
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

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="w-12 h-[2px] bg-red-600 mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl text-black">
              {language === 'it' ? 'I nostri canali' : 'Our channels'}
            </h2>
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
            {language === 'it' ? 'Pronto a scalare il tuo business?' : 'Ready to scale your business?'}
          </h2>
          <p className="text-black/60 mb-10 max-w-xl mx-auto">
            {language === 'it'
              ? 'Contattaci per una consulenza gratuita. Analizzeremo insieme le migliori strategie per raggiungere i tuoi obiettivi.'
              : 'Contact us for a free consultation. We\'ll analyze together the best strategies to achieve your goals.'}
          </p>
          <Link 
            to="/contatti" 
            className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-medium text-sm tracking-wider uppercase hover:bg-black transition-colors duration-300 group"
          >
            {language === 'it' ? 'Richiedi una consulenza' : 'Request a consultation'}
            <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketingPage;
