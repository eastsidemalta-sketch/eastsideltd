import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import heroImage from '@/assets/hero-homepage.jpg';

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
      {/* Hero Section - Full Width with Background Image */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Performance Marketing" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>
        
        <div className="premium-container w-full py-8 lg:py-12 relative z-10">
          <div className="max-w-4xl">
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-6 animate-fade-in">
              {t('heroLabel')}
            </p>
            
            {/* Main Title with Editorial Font */}
            <h1 className="font-editorial text-5xl md:text-6xl lg:text-8xl text-foreground mb-8 leading-[1.1] animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {language === 'it' 
                ? <>Performance Marketing<br /><span className="italic">&</span> Realizzazione Siti</>
                : <>Performance Marketing<br /><span className="italic">&</span> Website Development</>}
            </h1>
            
            {/* Description */}
            <div className="max-w-2xl mb-10 space-y-4">
              <p className="font-elegant text-xl md:text-2xl italic text-foreground/70 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {language === 'it' 
                  ? 'Siti, strategie e performance: tutto per far crescere il tuo business.'
                  : 'Sites, strategies and performance: everything to grow your business.'}
              </p>
              <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
                {language === 'it'
                  ? 'Dalla strategia alla conversione, ogni progetto è ottimizzato per ottenere risultati misurabili.'
                  : 'From strategy to conversion, every project is optimized for measurable results.'}
              </p>
              <p className="font-editorial text-3xl md:text-4xl text-primary mt-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                {language === 'it'
                  ? 'Meno promesse. Più numeri.'
                  : 'Less promises. More numbers.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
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
              <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-4">
                {t('servicesLabel')}
              </p>
              <h2 className="font-editorial text-4xl md:text-5xl">
                {t('whatWeDo')}
              </h2>
            </div>
            <Link to="/servizi" className="premium-link mt-4 md:mt-0">
              {t('allServices')}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to={`/servizi/${service.slug}`}
                className="premium-card bg-background group transition-all duration-300 hover:bg-primary/5 hover:shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="service-number font-editorial text-5xl text-primary/20 group-hover:text-primary/40 transition-colors">{service.number}</span>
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
                  <div className="mt-6 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-2">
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
      <section className="py-32 bg-foreground text-background relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
        
        <div className="premium-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="font-editorial text-5xl md:text-6xl lg:text-7xl mb-2 group-hover:text-primary transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-background/60 font-light uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-transparent" />
        <div className="premium-container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl mb-6">
              {t('ctaTitle')}
            </h2>
            <p className="font-elegant text-xl md:text-2xl italic text-muted-foreground mx-auto mb-12">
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
