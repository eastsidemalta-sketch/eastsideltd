import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search, Globe, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import logoTaboola from '@/assets/logo-taboola.webp';
import logoOutbrain from '@/assets/logo-outbrain.png';
import logoMgid from '@/assets/logo-mgid.png';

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
      {/* Hero Section - Text Left, Logos Right */}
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

            {/* Right Side - Partner Logos & Platforms */}
            <div className="order-1 lg:order-2">
              <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 shadow-lg">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8 text-center">
                  {language === 'it' ? 'I nostri partner pubblicitari' : 'Our advertising partners'}
                </p>
                
                {/* Native Ads Logos */}
                <div className="mb-10">
                  <p className="text-xs text-muted-foreground mb-4 text-center">Native Ads</p>
                  <div className="flex flex-wrap items-center justify-center gap-6">
                    <img src={logoTaboola} alt="Taboola" className="h-8 md:h-10 object-contain" />
                    <img src={logoOutbrain} alt="Outbrain" className="h-8 md:h-10 object-contain" />
                    <img src={logoMgid} alt="MGID" className="h-8 md:h-10 object-contain" />
                  </div>
                </div>

                {/* Social & Search Ads */}
                <div className="grid grid-cols-2 gap-6">
                  {/* Facebook Ads */}
                  <div className="flex flex-col items-center p-6 bg-background rounded-xl border border-border">
                    <div className="w-14 h-14 bg-[#1877F2] rounded-full flex items-center justify-center mb-3">
                      <Facebook className="w-8 h-8 text-white fill-white" />
                    </div>
                    <span className="text-sm font-medium">Facebook Ads</span>
                  </div>

                  {/* Google Ads */}
                  <div className="flex flex-col items-center p-6 bg-background rounded-xl border border-border">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-3 border border-border">
                      <svg viewBox="0 0 24 24" className="w-8 h-8">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    <span className="text-sm font-medium">Google Ads</span>
                  </div>
                </div>

                {/* Additional platforms hint */}
                <p className="text-xs text-muted-foreground mt-8 text-center">
                  + Email Marketing, SMS, Push Notifications
                </p>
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