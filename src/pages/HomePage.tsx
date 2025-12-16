import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: language === 'it' ? 'Veloce' : language === 'en' ? 'Fast' : language === 'fr' ? 'Rapide' : 'Rápido',
      description: language === 'it' ? 'Prestazioni ottimizzate per un caricamento istantaneo.' : 
                   language === 'en' ? 'Optimized performance for instant loading.' :
                   language === 'fr' ? 'Performances optimisées pour un chargement instantané.' :
                   'Rendimiento optimizado para carga instantánea.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: language === 'it' ? 'Sicuro' : language === 'en' ? 'Secure' : language === 'fr' ? 'Sécurisé' : 'Seguro',
      description: language === 'it' ? 'Protezione completa per i tuoi dati e quelli dei tuoi clienti.' :
                   language === 'en' ? 'Complete protection for your data and your customers.' :
                   language === 'fr' ? 'Protection complète pour vos données et celles de vos clients.' :
                   'Protección completa para tus datos y los de tus clientes.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: language === 'it' ? 'Multilingue' : language === 'en' ? 'Multilingual' : language === 'fr' ? 'Multilingue' : 'Multilingüe',
      description: language === 'it' ? 'Supporto nativo per italiano, inglese, francese e spagnolo.' :
                   language === 'en' ? 'Native support for Italian, English, French and Spanish.' :
                   language === 'fr' ? 'Support natif pour l\'italien, l\'anglais, le français et l\'espagnol.' :
                   'Soporte nativo para italiano, inglés, francés y español.'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: language === 'it' ? 'Moderno' : language === 'en' ? 'Modern' : language === 'fr' ? 'Moderne' : 'Moderno',
      description: language === 'it' ? 'Design contemporaneo che cattura l\'attenzione.' :
                   language === 'en' ? 'Contemporary design that captures attention.' :
                   language === 'fr' ? 'Design contemporain qui capte l\'attention.' :
                   'Diseño contemporáneo que captura la atención.'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-hero py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              {language === 'it' ? 'Template Professionale' : 
               language === 'en' ? 'Professional Template' :
               language === 'fr' ? 'Template Professionnel' :
               'Plantilla Profesional'}
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              {language === 'it' ? 'Crea il tuo sito vetrina ' :
               language === 'en' ? 'Create your showcase website ' :
               language === 'fr' ? 'Créez votre site vitrine ' :
               'Crea tu sitio web '}
              <span className="gradient-text">
                {language === 'it' ? 'professionale' :
                 language === 'en' ? 'professional' :
                 language === 'fr' ? 'professionnel' :
                 'profesional'}
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {language === 'it' ? 'Un template moderno e personalizzabile per creare siti vetrina eleganti in pochi minuti. Gestione completa tramite pannello admin.' :
               language === 'en' ? 'A modern, customizable template to create elegant showcase websites in minutes. Full management via admin panel.' :
               language === 'fr' ? 'Un template moderne et personnalisable pour créer des sites vitrines élégants en quelques minutes. Gestion complète via le panneau admin.' :
               'Una plantilla moderna y personalizable para crear sitios web elegantes en minutos. Gestión completa a través del panel de administración.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-primary gap-2" asChild>
                <Link to="/contatti">
                  {t('contactUs')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/chi-siamo">
                  {t('about')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              {language === 'it' ? 'Caratteristiche Principali' :
               language === 'en' ? 'Key Features' :
               language === 'fr' ? 'Caractéristiques Principales' :
               'Características Principales'}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'it' ? 'Tutto ciò di cui hai bisogno per creare un sito vetrina di successo.' :
               language === 'en' ? 'Everything you need to create a successful showcase website.' :
               language === 'fr' ? 'Tout ce dont vous avez besoin pour créer un site vitrine réussi.' :
               'Todo lo que necesitas para crear un sitio web de éxito.'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-elevated p-6 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-4">
            {language === 'it' ? 'Pronto a iniziare?' :
             language === 'en' ? 'Ready to get started?' :
             language === 'fr' ? 'Prêt à commencer?' :
             '¿Listo para empezar?'}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            {language === 'it' ? 'Contattaci oggi stesso per scoprire come possiamo aiutarti a creare il tuo sito vetrina perfetto.' :
             language === 'en' ? 'Contact us today to discover how we can help you create your perfect showcase website.' :
             language === 'fr' ? 'Contactez-nous aujourd\'hui pour découvrir comment nous pouvons vous aider à créer votre site vitrine parfait.' :
             'Contáctanos hoy para descubrir cómo podemos ayudarte a crear tu sitio web perfecto.'}
          </p>
          <Button size="lg" variant="secondary" className="gap-2" asChild>
            <Link to="/contatti">
              {t('contactUs')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
