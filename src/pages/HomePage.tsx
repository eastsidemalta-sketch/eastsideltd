import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  MessageSquare, 
  Bell, 
  Layout, 
  Facebook, 
  Chrome,
  ArrowRight,
  Target,
  Users,
  TrendingUp,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: Mail,
      title: 'EMAIL MARKETING',
      description: language === 'it' ? 'Campagne email personalizzate per raggiungere il tuo pubblico' :
                   language === 'en' ? 'Personalized email campaigns to reach your audience' :
                   language === 'fr' ? 'Campagnes email personnalisées pour atteindre votre audience' :
                   'Campañas de email personalizadas para llegar a tu audiencia'
    },
    {
      icon: MessageSquare,
      title: 'SMS ADV',
      description: language === 'it' ? 'Marketing SMS diretto ed efficace' :
                   language === 'en' ? 'Direct and effective SMS marketing' :
                   language === 'fr' ? 'Marketing SMS direct et efficace' :
                   'Marketing SMS directo y efectivo'
    },
    {
      icon: Bell,
      title: 'PUSH NOTIFICATION',
      description: language === 'it' ? 'Notifiche push per engagement immediato' :
                   language === 'en' ? 'Push notifications for immediate engagement' :
                   language === 'fr' ? 'Notifications push pour un engagement immédiat' :
                   'Notificaciones push para engagement inmediato'
    },
    {
      icon: Layout,
      title: 'NATIVE ADS',
      description: language === 'it' ? 'Pubblicità nativa integrata nei contenuti' :
                   language === 'en' ? 'Native advertising integrated into content' :
                   language === 'fr' ? 'Publicité native intégrée au contenu' :
                   'Publicidad nativa integrada en el contenido'
    },
    {
      icon: Facebook,
      title: 'FACEBOOK ADS',
      description: language === 'it' ? 'Campagne social mirate su Facebook' :
                   language === 'en' ? 'Targeted social campaigns on Facebook' :
                   language === 'fr' ? 'Campagnes sociales ciblées sur Facebook' :
                   'Campañas sociales dirigidas en Facebook'
    },
    {
      icon: Chrome,
      title: 'GOOGLE ADS',
      description: language === 'it' ? 'Pubblicità Google per massima visibilità' :
                   language === 'en' ? 'Google advertising for maximum visibility' :
                   language === 'fr' ? 'Publicité Google pour une visibilité maximale' :
                   'Publicidad de Google para máxima visibilidad'
    }
  ];

  const stats = [
    { icon: Target, value: '10+', label: language === 'it' ? 'Anni di esperienza' : language === 'en' ? 'Years of experience' : language === 'fr' ? 'Années d\'expérience' : 'Años de experiencia' },
    { icon: Users, value: '500+', label: language === 'it' ? 'Clienti soddisfatti' : language === 'en' ? 'Happy clients' : language === 'fr' ? 'Clients satisfaits' : 'Clientes satisfechos' },
    { icon: TrendingUp, value: '1M+', label: language === 'it' ? 'Lead generati' : language === 'en' ? 'Leads generated' : language === 'fr' ? 'Leads générés' : 'Leads generados' },
    { icon: Award, value: '98%', label: language === 'it' ? 'Tasso di successo' : language === 'en' ? 'Success rate' : language === 'fr' ? 'Taux de réussite' : 'Tasa de éxito' },
  ];

  return (
    <div className="flex flex-col">
      {/* Red accent bar */}
      <div className="red-bar" />
      
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 animate-slide-up">
              <span className="text-primary">LEAD GENERATION</span>
              <br />
              <span className="text-foreground">SPECIALISTS</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up stagger-1">
              {language === 'it' ? 'Siamo specializzati in: lead generation, web marketing, direct mailing marketing e sviluppo web.' :
               language === 'en' ? 'We specialize in: lead generation, web marketing, direct mailing marketing and web development.' :
               language === 'fr' ? 'Nous sommes spécialisés dans : la génération de leads, le web marketing, le marketing par mailing direct et le développement web.' :
               'Nos especializamos en: generación de leads, marketing web, marketing de correo directo y desarrollo web.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
              <Button size="lg" className="btn-primary px-8 py-6 text-base font-semibold" asChild>
                <Link to="/contatti">
                  {t('contactUs')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-red px-8 py-6 text-base font-semibold" asChild>
                <Link to="/servizi">
                  {t('services')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card-service group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-6">
                  <service.icon className="service-icon group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                {language === 'it' ? 'Chi Siamo' :
                 language === 'en' ? 'About Us' :
                 language === 'fr' ? 'À Propos' :
                 'Sobre Nosotros'}
              </h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-8" />
            </div>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed text-center">
              <p>
                {language === 'it' ? 'Con dieci anni di esperienza nella Lead Generation, la nostra azienda è sempre focalizzata sulle tendenze del mercato per offrire ai clienti i migliori strumenti per raggiungere il maggior numero possibile di persone in target ben definiti.' :
                 language === 'en' ? 'With ten years of experience in Lead Generation, our company is always focused on market trends to provide customers with the best tools to reach as many people as possible in well-defined targets.' :
                 language === 'fr' ? 'Avec dix ans d\'expérience dans la génération de leads, notre entreprise est toujours focalisée sur les tendances du marché pour offrir aux clients les meilleurs outils pour atteindre le plus grand nombre de personnes possible dans des cibles bien définies.' :
                 'Con diez años de experiencia en Generación de Leads, nuestra empresa siempre está enfocada en las tendencias del mercado para ofrecer a los clientes las mejores herramientas para llegar al mayor número de personas posible en targets bien definidos.'}
              </p>
              <p>
                {language === 'it' ? 'La soddisfazione dei nostri clienti è l\'obiettivo principale della nostra azienda. Creiamo campagne altamente mirate per evitare l\'esposizione del tuo brand a un pubblico eterogeneo e non qualificato.' :
                 language === 'en' ? 'The satisfaction of our customers is the main goal of our company. We create highly targeted campaigns to avoid exposing your brand to a heterogeneous and unqualified audience.' :
                 language === 'fr' ? 'La satisfaction de nos clients est l\'objectif principal de notre entreprise. Nous créons des campagnes hautement ciblées pour éviter d\'exposer votre marque à un public hétérogène et non qualifié.' :
                 'La satisfacción de nuestros clientes es el objetivo principal de nuestra empresa. Creamos campañas altamente dirigidas para evitar exponer tu marca a una audiencia heterogénea y no calificada.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <stat.icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-accent-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            {language === 'it' ? 'Pronto a far crescere il tuo business?' :
             language === 'en' ? 'Ready to grow your business?' :
             language === 'fr' ? 'Prêt à développer votre entreprise?' :
             '¿Listo para hacer crecer tu negocio?'}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            {language === 'it' ? 'Contattaci oggi stesso per una consulenza gratuita e scopri come possiamo aiutarti a raggiungere i tuoi obiettivi.' :
             language === 'en' ? 'Contact us today for a free consultation and discover how we can help you achieve your goals.' :
             language === 'fr' ? 'Contactez-nous aujourd\'hui pour une consultation gratuite et découvrez comment nous pouvons vous aider à atteindre vos objectifs.' :
             'Contáctanos hoy para una consulta gratuita y descubre cómo podemos ayudarte a alcanzar tus objetivos.'}
          </p>
          <Button size="lg" className="btn-dark px-10 py-6 text-base font-semibold" asChild>
            <Link to="/contatti">
              {t('contactUs')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Bottom red bar */}
      <div className="red-bar" />
    </div>
  );
};

export default HomePage;
