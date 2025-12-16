import React from 'react';
import { Code, Palette, Megaphone, BarChart3, Check } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: language === 'it' ? 'Sviluppo Web' :
             language === 'en' ? 'Web Development' :
             language === 'fr' ? 'Développement Web' :
             'Desarrollo Web',
      description: language === 'it' ? 'Creiamo siti web moderni, veloci e responsive che rappresentano al meglio la tua attività.' :
                   language === 'en' ? 'We create modern, fast, and responsive websites that best represent your business.' :
                   language === 'fr' ? 'Nous créons des sites web modernes, rapides et responsive qui représentent au mieux votre activité.' :
                   'Creamos sitios web modernos, rápidos y responsive que representan mejor tu negocio.',
      features: [
        language === 'it' ? 'Design personalizzato' : language === 'en' ? 'Custom design' : language === 'fr' ? 'Design personnalisé' : 'Diseño personalizado',
        language === 'it' ? 'SEO ottimizzato' : language === 'en' ? 'SEO optimized' : language === 'fr' ? 'SEO optimisé' : 'SEO optimizado',
        language === 'it' ? 'Mobile-first' : 'Mobile-first'
      ]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: language === 'it' ? 'Design Grafico' :
             language === 'en' ? 'Graphic Design' :
             language === 'fr' ? 'Design Graphique' :
             'Diseño Gráfico',
      description: language === 'it' ? 'Dal logo all\'identità visiva completa, diamo vita alle tue idee con creatività e professionalità.' :
                   language === 'en' ? 'From logo to complete visual identity, we bring your ideas to life with creativity and professionalism.' :
                   language === 'fr' ? 'Du logo à l\'identité visuelle complète, nous donnons vie à vos idées avec créativité et professionnalisme.' :
                   'Desde el logo hasta la identidad visual completa, damos vida a tus ideas con creatividad y profesionalismo.',
      features: [
        language === 'it' ? 'Logo e branding' : language === 'en' ? 'Logo and branding' : language === 'fr' ? 'Logo et branding' : 'Logo y branding',
        language === 'it' ? 'Materiale marketing' : language === 'en' ? 'Marketing materials' : language === 'fr' ? 'Matériel marketing' : 'Material de marketing',
        language === 'it' ? 'Social media assets' : 'Social media assets'
      ]
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: language === 'it' ? 'Marketing Digitale' :
             language === 'en' ? 'Digital Marketing' :
             language === 'fr' ? 'Marketing Digital' :
             'Marketing Digital',
      description: language === 'it' ? 'Strategie di marketing efficaci per aumentare la visibilità e far crescere il tuo business online.' :
                   language === 'en' ? 'Effective marketing strategies to increase visibility and grow your business online.' :
                   language === 'fr' ? 'Stratégies marketing efficaces pour augmenter la visibilité et développer votre entreprise en ligne.' :
                   'Estrategias de marketing efectivas para aumentar la visibilidad y hacer crecer tu negocio en línea.',
      features: [
        language === 'it' ? 'Social media management' : 'Social media management',
        language === 'it' ? 'Email marketing' : 'Email marketing',
        language === 'it' ? 'Content strategy' : 'Content strategy'
      ]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: language === 'it' ? 'Analytics & SEO' :
             language === 'en' ? 'Analytics & SEO' :
             language === 'fr' ? 'Analytics & SEO' :
             'Analytics y SEO',
      description: language === 'it' ? 'Monitoriamo e ottimizziamo le prestazioni del tuo sito per garantire i migliori risultati.' :
                   language === 'en' ? 'We monitor and optimize your site performance to ensure the best results.' :
                   language === 'fr' ? 'Nous surveillons et optimisons les performances de votre site pour garantir les meilleurs résultats.' :
                   'Monitoreamos y optimizamos el rendimiento de tu sitio para garantizar los mejores resultados.',
      features: [
        language === 'it' ? 'Report dettagliati' : language === 'en' ? 'Detailed reports' : language === 'fr' ? 'Rapports détaillés' : 'Informes detallados',
        language === 'it' ? 'Ottimizzazione continua' : language === 'en' ? 'Continuous optimization' : language === 'fr' ? 'Optimisation continue' : 'Optimización continua',
        language === 'it' ? 'Keyword research' : 'Keyword research'
      ]
    }
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            {t('services')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'it' ? 'Soluzioni complete per la tua presenza online.' :
             language === 'en' ? 'Complete solutions for your online presence.' :
             language === 'fr' ? 'Solutions complètes pour votre présence en ligne.' :
             'Soluciones completas para tu presencia en línea.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-elevated p-8 group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 mb-6 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-muted rounded-2xl p-12">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            {language === 'it' ? 'Pronto a iniziare il tuo progetto?' :
             language === 'en' ? 'Ready to start your project?' :
             language === 'fr' ? 'Prêt à démarrer votre projet?' :
             '¿Listo para empezar tu proyecto?'}
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            {language === 'it' ? 'Contattaci per una consulenza gratuita e scopri come possiamo aiutarti.' :
             language === 'en' ? 'Contact us for a free consultation and find out how we can help you.' :
             language === 'fr' ? 'Contactez-nous pour une consultation gratuite et découvrez comment nous pouvons vous aider.' :
             'Contáctanos para una consulta gratuita y descubre cómo podemos ayudarte.'}
          </p>
          <Button className="btn-primary" asChild>
            <Link to="/contatti">{t('contactUs')}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
