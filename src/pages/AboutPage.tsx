import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const AboutPage: React.FC = () => {
  const { language } = useLanguage();

  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: language === 'it' ? 'Qualità' : language === 'en' ? 'Quality' : language === 'fr' ? 'Qualité' : 'Calidad',
      description: language === 'it' ? 'Ci impegniamo a fornire solo prodotti e servizi di alta qualità.' :
                   language === 'en' ? 'We are committed to providing only high-quality products and services.' :
                   language === 'fr' ? 'Nous nous engageons à fournir uniquement des produits et services de haute qualité.' :
                   'Nos comprometemos a proporcionar solo productos y servicios de alta calidad.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: language === 'it' ? 'Clienti' : language === 'en' ? 'Customers' : language === 'fr' ? 'Clients' : 'Clientes',
      description: language === 'it' ? 'I nostri clienti sono al centro di tutto ciò che facciamo.' :
                   language === 'en' ? 'Our customers are at the center of everything we do.' :
                   language === 'fr' ? 'Nos clients sont au centre de tout ce que nous faisons.' :
                   'Nuestros clientes están en el centro de todo lo que hacemos.'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: language === 'it' ? 'Eccellenza' : language === 'en' ? 'Excellence' : language === 'fr' ? 'Excellence' : 'Excelencia',
      description: language === 'it' ? 'Puntiamo sempre all\'eccellenza in ogni aspetto del nostro lavoro.' :
                   language === 'en' ? 'We always strive for excellence in every aspect of our work.' :
                   language === 'fr' ? 'Nous visons toujours l\'excellence dans tous les aspects de notre travail.' :
                   'Siempre apuntamos a la excelencia en cada aspecto de nuestro trabajo.'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: language === 'it' ? 'Passione' : language === 'en' ? 'Passion' : language === 'fr' ? 'Passion' : 'Pasión',
      description: language === 'it' ? 'La passione per il nostro lavoro ci guida ogni giorno.' :
                   language === 'en' ? 'Passion for our work drives us every day.' :
                   language === 'fr' ? 'La passion pour notre travail nous guide chaque jour.' :
                   'La pasión por nuestro trabajo nos impulsa cada día.'
    }
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            {language === 'it' ? 'Chi Siamo' :
             language === 'en' ? 'About Us' :
             language === 'fr' ? 'À Propos' :
             'Nosotros'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'it' ? 'Scopri la nostra storia, i nostri valori e la nostra missione.' :
             language === 'en' ? 'Discover our story, values, and mission.' :
             language === 'fr' ? 'Découvrez notre histoire, nos valeurs et notre mission.' :
             'Descubre nuestra historia, valores y misión.'}
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">
              {language === 'it' ? 'La Nostra Storia' :
               language === 'en' ? 'Our Story' :
               language === 'fr' ? 'Notre Histoire' :
               'Nuestra Historia'}
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                {language === 'it' ? 'Siamo nati con l\'obiettivo di creare soluzioni web innovative e accessibili a tutti. La nostra esperienza nel settore ci permette di offrire prodotti di qualità superiore.' :
                 language === 'en' ? 'We were born with the goal of creating innovative and accessible web solutions. Our industry experience allows us to offer superior quality products.' :
                 language === 'fr' ? 'Nous sommes nés avec l\'objectif de créer des solutions web innovantes et accessibles à tous. Notre expérience dans le secteur nous permet d\'offrir des produits de qualité supérieure.' :
                 'Nacimos con el objetivo de crear soluciones web innovadoras y accesibles para todos. Nuestra experiencia en el sector nos permite ofrecer productos de calidad superior.'}
              </p>
              <p>
                {language === 'it' ? 'Ogni progetto che realizziamo è frutto di dedizione, creatività e attenzione ai dettagli. Crediamo che ogni cliente meriti il meglio.' :
                 language === 'en' ? 'Every project we create is the result of dedication, creativity, and attention to detail. We believe every client deserves the best.' :
                 language === 'fr' ? 'Chaque projet que nous réalisons est le fruit de dévouement, de créativité et d\'attention aux détails. Nous croyons que chaque client mérite le meilleur.' :
                 'Cada proyecto que realizamos es fruto de dedicación, creatividad y atención al detalle. Creemos que cada cliente merece lo mejor.'}
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl font-display font-bold gradient-text">10+</span>
                <p className="text-muted-foreground mt-2">
                  {language === 'it' ? 'Anni di esperienza' :
                   language === 'en' ? 'Years of experience' :
                   language === 'fr' ? 'Années d\'expérience' :
                   'Años de experiencia'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">
            {language === 'it' ? 'I Nostri Valori' :
             language === 'en' ? 'Our Values' :
             language === 'fr' ? 'Nos Valeurs' :
             'Nuestros Valores'}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="card-elevated p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                {value.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
