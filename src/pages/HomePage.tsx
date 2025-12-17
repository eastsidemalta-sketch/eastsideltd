import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search, Globe, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import heroServicesImage from '@/assets/hero-services-collage.jpg';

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
      {/* Hero Section - Text Left, Image Right */}
      <section className="min-h-[90vh] flex items-center bg-background">
        <div className="premium-container w-full py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className="order-2 lg:order-1">
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-6 animate-fade-in">
                {t('heroLabel')}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-8 leading-tight">
                {t('heroTitle')}
              </h1>
              
              {/* Main Services Description */}
              <div className="space-y-8 mb-10">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 border border-primary/30 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">
                      {language === 'it' ? 'Realizzazione Siti' : 'Website Development'}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {language === 'it' 
                        ? 'Con la piattaforma Webixxo possiamo creare dei siti e aggiungere tutte le funzioni possibili sulla base delle esigenze dei clienti.'
                        : 'With the Webixxo platform we can create websites and add all possible features based on customer needs.'}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 border border-primary/30 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">
                      Performance Marketing
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {language === 'it'
                        ? "Specializzati in strategie di acquisizione multi-canale. Trasformiamo ogni touchpoint in un'opportunità di crescita per il tuo business."
                        : 'Specialized in multi-channel acquisition strategies. We transform every touchpoint into a growth opportunity for your business.'}
                    </p>
                  </div>
                </div>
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

            {/* Right Side - Image */}
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src={heroServicesImage} 
                  alt="Digital Marketing Services - Taboola, MGID, Outbrain, Facebook, Google" 
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 -z-10 rounded-lg" />
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/5 -z-10 rounded-lg" />
              </div>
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