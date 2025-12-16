import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Bell, Layout, Facebook, Search } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const services = [
  {
    number: '01',
    title: 'Email Marketing',
    description: 'Campagne email personalizzate e automatizzate per massimizzare conversioni e engagement.',
    icon: Mail,
    slug: 'email-marketing'
  },
  {
    number: '02',
    title: 'SMS Advertising',
    description: 'Messaggi diretti e immediati con tassi di apertura superiori al 98%.',
    icon: MessageSquare,
    slug: 'sms-advertising'
  },
  {
    number: '03',
    title: 'Push Notifications',
    description: 'Notifiche istantanee per re-engagement e comunicazioni in tempo reale.',
    icon: Bell,
    slug: 'push-notifications'
  },
  {
    number: '04',
    title: 'Native Ads',
    description: 'Pubblicità integrata nei contenuti per un\'esperienza utente non invasiva.',
    icon: Layout,
    slug: 'native-ads'
  },
  {
    number: '05',
    title: 'Facebook Ads',
    description: 'Campagne mirate su Facebook e Instagram per raggiungere il tuo pubblico ideale.',
    icon: Facebook,
    slug: 'facebook-ads'
  },
  {
    number: '06',
    title: 'Google Ads',
    description: 'Visibilità immediata su Google Search, Display e YouTube.',
    icon: Search,
    slug: 'google-ads'
  }
];

const stats = [
  { value: '500M+', label: 'Messaggi inviati' },
  { value: '98%', label: 'Delivery rate' },
  { value: '150+', label: 'Clienti attivi' },
  { value: '12+', label: 'Anni di esperienza' }
];

const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center">
        <div className="premium-container w-full py-20">
          <div className="max-w-4xl">
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-6 animate-fade-in">
              Web Marketing Agency
            </p>
            <h1 className="premium-heading text-foreground mb-8">
              Performance Marketing
              <br />
              <span className="text-muted-foreground">che genera risultati</span>
            </h1>
            <p className="premium-subheading mb-12">
              Specializzati in strategie di acquisizione multi-canale. 
              Trasformiamo ogni touchpoint in un'opportunità di crescita per il tuo business.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contatti" className="premium-button group">
                Inizia ora
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/servizi" className="premium-button-outline">
                I nostri servizi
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
                Servizi
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold">
                Cosa facciamo
              </h2>
            </div>
            <Link to="/servizi" className="premium-link mt-4 md:mt-0">
              Tutti i servizi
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
                    Scopri di più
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
              Pronto a scalare il tuo business?
            </h2>
            <p className="premium-subheading mx-auto mb-12">
              Contattaci per una consulenza gratuita. Analizzeremo insieme le migliori strategie per raggiungere i tuoi obiettivi.
            </p>
            <Link to="/contatti" className="premium-button group">
              Richiedi una consulenza
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
