import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import aboutInfographic from '@/assets/about-infographic.jpg';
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
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-white -mt-[80px] md:-mt-[84px]">
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-0 min-h-[80vh]">
            {/* Left content area */}
            <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-12 lg:px-20 pb-8 lg:py-0 pt-24 lg:pt-32">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl xl:text-8xl text-black mb-8 leading-[1.05] tracking-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {language === 'it' ? <><span className="italic text-red-600">Chi</span><br />Siamo</> :
                 language === 'en' ? <><span className="italic text-red-600">About</span><br />Us</> :
                 language === 'fr' ? <><span className="italic text-red-600">À</span><br />Propos</> :
                 <><span className="italic text-red-600">Sobre</span><br />Nosotros</>}
              </h1>
              
              <div className="max-w-lg mb-10 space-y-4">
                <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  {language === 'it' ? 'Siamo nati con l\'obiettivo di creare soluzioni web innovative e accessibili a tutti. La nostra esperienza nel settore ci permette di offrire prodotti di qualità superiore.' :
                   language === 'en' ? 'We were born with the goal of creating innovative and accessible web solutions. Our industry experience allows us to offer superior quality products.' :
                   language === 'fr' ? 'Nous sommes nés avec l\'objectif de créer des solutions web innovantes et accessibles à tous. Notre expérience dans le secteur nous permet d\'offrir des produits de qualité supérieure.' :
                   'Nacimos con el objetivo de crear soluciones web innovadoras y accesibles para todos. Nuestra experiencia en el sector nos permite ofrecer productos de calidad superior.'}
                </p>
                <p className="font-serif text-xl md:text-2xl italic text-red-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  {language === 'it' ? 'Passione, qualità, risultati.' :
                   language === 'fr' ? 'Passion, qualité, résultats.' :
                   language === 'es' ? 'Pasión, calidad, resultados.' :
                   'Passion, quality, results.'}
                </p>
              </div>
            </div>

            {/* Right side - infographic */}
            <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden pt-10 bg-white items-center justify-center p-4">
              <img 
                src={aboutInfographic} 
                alt="Company infographic" 
                className="w-full max-w-xl xl:max-w-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile only infographic */}
      <section className="py-8 md:py-12 bg-white lg:hidden">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <img 
            src={aboutInfographic} 
            alt="Company infographic" 
            className="w-full max-w-sm mx-auto object-contain"
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight mb-4">
              {language === 'it' ? 'La Nostra Storia' :
               language === 'en' ? 'Our Story' :
               language === 'fr' ? 'Notre Histoire' :
               'Nuestra Historia'}
            </h2>
          </div>
          <div className="max-w-3xl space-y-6 text-black/70 leading-relaxed">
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
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white border-t border-black/10">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-black tracking-tight">
              {language === 'it' ? 'I Nostri Valori' :
               language === 'en' ? 'Our Values' :
               language === 'fr' ? 'Nos Valeurs' :
               'Nuestros Valores'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-black/10">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 md:p-10 border-r border-b border-black/10 group hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 mb-6 border border-gray-300 text-red-600 flex items-center justify-center group-hover:border-red-600 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-black mb-3">{value.title}</h3>
                <p className="text-sm text-black/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
