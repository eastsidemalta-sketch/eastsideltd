import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layout, Database, Target, Smartphone, Zap, Shield } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import heroImage from '@/assets/hero-webdev-new.jpg';

const WebDevelopmentPage: React.FC = () => {
  const { language } = useLanguage();

  const services = [
    {
      number: '01',
      icon: Layout,
      title: language === 'it' ? 'Siti Web Corporate' : 'Corporate Websites',
      description: language === 'it' 
        ? 'Siti web professionali che rappresentano al meglio la tua azienda e i tuoi valori.'
        : 'Professional websites that best represent your company and values.'
    },
    {
      number: '02',
      icon: Database,
      title: language === 'it' ? 'CRM' : 'CRM',
      description: language === 'it'
        ? 'Applicativi per migliorare i tuoi processi aziendali.'
        : 'Applications to improve your business processes.'
    },
    {
      number: '03',
      icon: Target,
      title: language === 'it' ? 'Landing Page' : 'Landing Pages',
      description: language === 'it'
        ? 'Pagine di conversione per campagne marketing.'
        : 'Conversion pages for marketing campaigns.'
    },
    {
      number: '04',
      icon: Smartphone,
      title: language === 'it' ? 'Design Responsive' : 'Responsive Design',
      description: language === 'it'
        ? 'Interfacce ottimizzate per ogni dispositivo, dal desktop allo smartphone.'
        : 'Interfaces optimized for every device, from desktop to smartphone.'
    },
    {
      number: '05',
      icon: Zap,
      title: language === 'it' ? 'Performance' : 'Performance',
      description: language === 'it'
        ? 'Siti veloci e ottimizzati per garantire la migliore esperienza utente.'
        : 'Fast and optimized sites to ensure the best user experience.'
    },
    {
      number: '06',
      icon: Shield,
      title: language === 'it' ? 'Sicurezza' : 'Security',
      description: language === 'it'
        ? 'Implementazioni sicure con le migliori pratiche di cybersecurity.'
        : 'Secure implementations with cybersecurity best practices.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-white -mt-[80px] md:-mt-20">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-[112px] md:pt-[84px] pb-4 md:pb-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black mb-6 leading-tight">
                {language === 'it' 
                  ? <>Creiamo esperienze<br /><span className="italic text-red-600">digitali</span> memorabili</>
                  : <>We create memorable<br /><span className="italic text-red-600">digital</span> experiences</>}
              </h1>
              <p className="text-black/70 text-lg leading-relaxed mb-8 max-w-lg">
                {language === 'it'
                  ? 'Progettiamo e sviluppiamo siti web e applicazioni che combinano design elegante, performance eccellenti e tecnologie all\'avanguardia.'
                  : 'We design and develop websites and applications that combine elegant design, excellent performance, and cutting-edge technologies.'}
              </p>
              <Link 
                to="/contatti" 
                className="inline-flex items-center px-8 py-4 bg-black text-white font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-colors duration-300 group"
              >
                {language === 'it' ? 'Richiedi una consulenza gratuita' : 'Request a free consultation'}
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="hidden lg:block relative overflow-hidden bg-white">
              <img 
                src={heroImage} 
                alt="Web development workspace"
                className="w-full h-full object-contain mix-blend-multiply brightness-105 contrast-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-6 md:py-10 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-black mb-4">
              {language === 'it' ? 'Strategie che funzionano' : 'Strategies that work'}
            </h2>
            <p className="text-black/70 text-lg">
              {language === 'it' ? 'Tutto ciò che serve per far crescere il tuo brand online' : 'Everything you need to grow your brand online'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black/10">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 md:p-10 border-r border-b border-black/10 group hover:bg-gray-50 transition-colors"
              >
                <span className="font-serif text-4xl text-black/10 group-hover:text-red-600/30 transition-colors">
                  {service.number}
                </span>
                <div className="mt-4">
                  <div className="flex items-center gap-3 mb-3">
                    <service.icon className="w-5 h-5 text-red-600" />
                    <h3 className="text-lg font-semibold text-black">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-black/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="px-6 md:px-12 lg:px-20 max-w-4xl mx-auto text-center">
          <div className="w-12 h-[2px] bg-red-600 mx-auto mb-8" />
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-6">
            {language === 'it' ? 'Hai un progetto in mente?' : 'Have a project in mind?'}
          </h2>
          <p className="text-black/60 mb-10 max-w-xl mx-auto">
            {language === 'it'
              ? 'Raccontaci la tua idea e insieme troveremo la soluzione migliore per realizzarla.'
              : 'Tell us your idea and together we\'ll find the best solution to make it happen.'}
          </p>
          <Link 
            to="/contatti" 
            className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-medium text-sm tracking-wider uppercase hover:bg-black transition-colors duration-300 group"
          >
            {language === 'it' ? 'Contattaci' : 'Contact us'}
            <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default WebDevelopmentPage;
