import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import logoEastside from '@/assets/logo-eastside-main.jpg';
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
    <div className="min-h-screen bg-white">
      <section className="relative bg-white -mt-[80px] md:-mt-20">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-[68px] md:pt-[160px] pb-16 md:pb-24">
          {/* Header */}
          <div className="mb-20 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-foreground mb-6 leading-tight">
            {language === 'it' ? 'Chi Siamo' :
             language === 'en' ? 'About Us' :
             language === 'fr' ? 'À Propos' :
             'Nosotros'}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light tracking-wide">
            {language === 'it' ? 'Scopri la nostra storia, i nostri valori e la nostra missione.' :
             language === 'en' ? 'Discover our story, values, and mission.' :
             language === 'fr' ? 'Découvrez notre histoire, nos valeurs et notre mission.' :
             'Descubre nuestra historia, valores y misión.'}
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl md:text-3xl font-serif italic text-foreground mb-8">
              {language === 'it' ? 'La Nostra Storia' :
               language === 'en' ? 'Our Story' :
               language === 'fr' ? 'Notre Histoire' :
               'Nuestra Historia'}
            </h2>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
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
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 flex flex-col items-center justify-center border border-gray-200 p-8">
              <img 
                src={logoEastside} 
                alt="EastSide Logo" 
                className="h-48 md:h-56 object-contain mb-6 mix-blend-multiply"
              />
              <div className="text-center">
                <span className="text-6xl md:text-7xl font-serif italic text-red-600">10+</span>
                <p className="text-muted-foreground mt-4 text-sm uppercase tracking-widest font-medium">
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
        <div className="mb-12">
          <div className="w-12 h-[2px] bg-red-600 mb-6" />
          <h2 className="text-2xl md:text-3xl font-serif italic text-foreground">
            {language === 'it' ? 'I Nostri Valori' :
             language === 'en' ? 'Our Values' :
             language === 'fr' ? 'Nos Valeurs' :
             'Nuestros Valores'}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-8 border border-gray-200 hover:border-red-600 transition-colors"
            >
              <div className="w-12 h-12 mb-6 border border-gray-300 text-red-600 flex items-center justify-center">
                {value.icon}
              </div>
              <h3 className="text-lg font-serif italic text-foreground mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
