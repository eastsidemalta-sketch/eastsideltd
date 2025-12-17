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
    <div className="min-h-screen">
      {/* Hero Section - Full Width Text */}
      <section className="min-h-[70vh] flex items-center bg-background">
        <div className="premium-container w-full py-8 lg:py-12">
          <div className="max-w-5xl">
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4 animate-fade-in">
              {t('heroLabel')}
            </p>
            
            {/* Main Title with Serif Font */}
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl italic text-foreground/90 mb-10 leading-snug">
              {language === 'it' 
                ? 'Performance Marketing & Realizzazione Siti' 
                : 'Performance Marketing & Website Development'}
            </h1>
            
            {/* Description */}
            <div className="max-w-3xl mb-10 space-y-4">
              <p className="font-elegant text-2xl md:text-3xl italic text-foreground/80 leading-relaxed">
                {language === 'it' 
                  ? 'Siti, strategie e performance: tutto per far crescere il tuo business.'
                  : 'Sites, strategies and performance: everything to grow your business.'}
              </p>
              <p className="font-elegant text-xl md:text-2xl text-muted-foreground leading-relaxed">
                {language === 'it'
                  ? 'Dalla strategia alla conversione, ogni progetto è ottimizzato per ottenere risultati misurabili.'
                  : 'From strategy to conversion, every project is optimized for measurable results.'}
              </p>
              <p className="font-elegant text-lg md:text-xl text-muted-foreground leading-relaxed">
                {language === 'it'
                  ? 'Siti web performanti e campagne data-driven progettati per trasformare il traffico in clienti.'
                  : 'High-performing websites and data-driven campaigns designed to turn traffic into customers.'}
              </p>
              <p className="font-serif text-2xl md:text-4xl font-bold italic text-primary mt-8">
                {language === 'it'
                  ? 'Meno promesse. Più numeri.'
                  : 'Less promises. More numbers.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/contatti" className="premium-button group">
                {t('startNow')}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/servizi" className="premium-button-outline">
                {t('ourServices')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-secondary/50">
        <div className="premium-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
            <div>
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
                {t('servicesLabel')}
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold">
                {t('whatWeDo')}
              </h2>
            </div>
            <Link to="/servizi" className="premium-link mt-4 md:mt-0">
              {t('allServices')}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/servizi/${service.slug}`}
                className="premium-card bg-background group"
              >
                <span className="service-number">{service.number}</span>
                <div className="mt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-display font-semibold">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('learnMore')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-foreground text-background">
        <div className="premium-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-background/60 font-light">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="premium-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="premium-heading mb-6">
              {t('ctaTitle')}
            </h2>
            <p className="premium-subheading mx-auto mb-12">
              {t('ctaDescription')}
            </p>
            <Link to="/contatti" className="premium-button group">
              {t('requestConsultation')}
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;