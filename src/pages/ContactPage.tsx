import React, { useState, useEffect } from 'react';
import { Send, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

interface ContactSettings {
  show_name_field: boolean;
  show_lastname_field: boolean;
  show_phone_field: boolean;
  show_subject_field: boolean;
  show_message_field: boolean;
  enable_captcha: boolean;
  success_message_it: string;
  success_message_en: string;
  success_message_fr: string;
  success_message_es: string;
  display_email: string;
  display_phone: string;
  display_address_line1: string;
  display_address_line2: string;
  display_postal_code: string;
  display_city: string;
  display_country: string;
}

const contactSchema = z.object({
  name: z.string().trim().max(100, 'Name too long').optional(),
  last_name: z.string().trim().max(100, 'Last name too long').optional(),
  email: z.string().trim().email('Invalid email').max(255, 'Email too long'),
  phone: z.string().trim().max(30, 'Phone too long').optional(),
  subject: z.string().trim().max(200, 'Subject too long').optional(),
  message: z.string().trim().max(5000, 'Message too long').optional()
});

const ContactPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    last_name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [honeypot, setHoneypot] = useState('');

  const pageContent = {
    it: {
      title: 'Contattaci',
      subtitle: 'Hai un progetto in mente? Parliamone insieme e scopriamo come possiamo aiutarti a raggiungere i tuoi obiettivi di marketing.',
      formTitle: 'Inviaci un messaggio',
      address: 'Indirizzo',
      errorSending: "Errore nell'invio del messaggio",
      lastName: 'Cognome'
    },
    en: {
      title: 'Contact Us',
      subtitle: 'Have a project in mind? Let\'s talk about it together and discover how we can help you achieve your marketing goals.',
      formTitle: 'Send us a message',
      address: 'Address',
      errorSending: 'Error sending message',
      lastName: 'Last Name'
    },
    fr: {
      title: 'Contactez-nous',
      subtitle: 'Vous avez un projet en tête? Parlons-en ensemble et découvrons comment nous pouvons vous aider à atteindre vos objectifs marketing.',
      formTitle: 'Envoyez-nous un message',
      address: 'Adresse',
      errorSending: "Erreur lors de l'envoi du message",
      lastName: 'Nom de famille'
    },
    es: {
      title: 'Contáctanos',
      subtitle: '¿Tienes un proyecto en mente? Hablemos juntos y descubramos cómo podemos ayudarte a alcanzar tus objetivos de marketing.',
      formTitle: 'Envíanos un mensaje',
      address: 'Dirección',
      errorSending: 'Error al enviar el mensaje',
      lastName: 'Apellido'
    }
  };

  const content = pageContent[language] || pageContent.en;

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_settings')
        .select('show_name_field, show_lastname_field, show_phone_field, show_subject_field, show_message_field, enable_captcha, success_message_it, success_message_en, success_message_fr, success_message_es, display_email, display_phone, display_address_line1, display_address_line2, display_postal_code, display_city, display_country')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      
      if (data) {
        setSettings({
          show_name_field: data.show_name_field ?? true,
          show_lastname_field: data.show_lastname_field ?? true,
          show_phone_field: data.show_phone_field ?? true,
          show_subject_field: data.show_subject_field ?? true,
          show_message_field: data.show_message_field ?? true,
          enable_captcha: data.enable_captcha ?? true,
          success_message_it: data.success_message_it || 'Grazie per averci contattato!',
          success_message_en: data.success_message_en || 'Thank you for contacting us!',
          success_message_fr: data.success_message_fr || 'Merci de nous avoir contactés!',
          success_message_es: data.success_message_es || '¡Gracias por contactarnos!',
          display_email: data.display_email || 'info@eastside.agency',
          display_phone: data.display_phone || '+39 02 1234567',
          display_address_line1: data.display_address_line1 || 'Via Roma 123',
          display_address_line2: data.display_address_line2 || '',
          display_postal_code: data.display_postal_code || '00100',
          display_city: data.display_city || 'Roma',
          display_country: data.display_country || 'Italia'
        });
      } else {
        setSettings({
          show_name_field: true,
          show_lastname_field: true,
          show_phone_field: true,
          show_subject_field: true,
          show_message_field: true,
          enable_captcha: true,
          success_message_it: 'Grazie per averci contattato!',
          success_message_en: 'Thank you for contacting us!',
          success_message_fr: 'Merci de nous avoir contactés!',
          success_message_es: '¡Gracias por contactarnos!',
          display_email: 'info@eastside.agency',
          display_phone: '+39 02 1234567',
          display_address_line1: 'Via Roma 123',
          display_address_line2: '',
          display_postal_code: '00100',
          display_city: 'Roma',
          display_country: 'Italia'
        });
      }
    } catch (error) {
      console.error('Error fetching contact settings:', error);
      setSettings({
        show_name_field: true,
        show_lastname_field: true,
        show_phone_field: true,
        show_subject_field: true,
        show_message_field: true,
        enable_captcha: true,
        success_message_it: 'Grazie per averci contattato!',
        success_message_en: 'Thank you for contacting us!',
        success_message_fr: 'Merci de nous avoir contactés!',
        success_message_es: '¡Gracias por contactarnos!',
        display_email: 'info@eastside.agency',
        display_phone: '+39 02 1234567',
        display_address_line1: 'Via Roma 123',
        display_address_line2: '',
        display_postal_code: '00100',
        display_city: 'Roma',
        display_country: 'Italia'
      });
    } finally {
      setSettingsLoading(false);
    }
  };

  const getSuccessMessage = () => {
    if (!settings) return 'Thank you!';
    switch (language) {
      case 'it': return settings.success_message_it;
      case 'en': return settings.success_message_en;
      case 'fr': return settings.success_message_fr;
      case 'es': return settings.success_message_es;
      default: return settings.success_message_en;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (settings?.enable_captcha && honeypot) {
      toast({
        title: t('success'),
        description: getSuccessMessage()
      });
      return;
    }

    const validationResult = contactSchema.safeParse(formData);
    if (!validationResult.success) {
      toast({
        title: t('error'),
        description: validationResult.error.errors[0]?.message || 'Invalid input',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: formData.name || null,
          last_name: formData.last_name || null,
          email: formData.email,
          phone: formData.phone || null,
          subject: formData.subject || null,
          message: formData.message || null
        });

      if (error) throw error;

      toast({
        title: t('success'),
        description: getSuccessMessage()
      });

      setFormData({ name: '', last_name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: t('error'),
        description: content.errorSending,
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  if (settingsLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center bg-white -mt-[80px] md:-mt-[84px]">
        <div className="w-full">
          <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-24 lg:pt-32 pb-8">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl xl:text-8xl text-black mb-8 leading-[1.05] tracking-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {language === 'it' ? <><span className="italic text-red-600">Contattaci</span></> :
               language === 'en' ? <><span className="italic text-red-600">Contact</span> Us</> :
               language === 'fr' ? <><span className="italic text-red-600">Contactez</span>-nous</> :
               <><span className="italic text-red-600">Contáctanos</span></>}
            </h1>
            
            <div className="max-w-2xl">
              <p className="font-sans text-base md:text-lg text-black/80 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {content.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="space-y-10">
              <div className="group">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 border border-gray-300 flex items-center justify-center group-hover:border-red-600 transition-colors">
                    <Mail className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="font-serif italic text-lg">Email</h3>
                </div>
                <p className="text-muted-foreground pl-16 font-light">{settings?.display_email}</p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 border border-gray-300 flex items-center justify-center group-hover:border-red-600 transition-colors">
                    <Phone className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="font-serif italic text-lg">{t('phone')}</h3>
                </div>
                <p className="text-muted-foreground pl-16 font-light">{settings?.display_phone}</p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 border border-gray-300 flex items-center justify-center group-hover:border-red-600 transition-colors">
                    <MapPin className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="font-serif italic text-lg">{content.address}</h3>
                </div>
                <p className="text-muted-foreground pl-16 font-light">
                  {settings?.display_address_line1}
                  {settings?.display_address_line2 && <><br />{settings.display_address_line2}</>}
                  <br />{settings?.display_postal_code} {settings?.display_city}, {settings?.display_country}
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="border border-gray-200 p-8 md:p-12">
                <h2 className="text-2xl font-serif italic mb-8">{content.formTitle}</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot */}
                  {settings?.enable_captcha && (
                    <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-6">
                    {settings?.show_name_field && (
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-medium">{t('name')}</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="h-12 border-border rounded-none focus:border-primary focus:ring-0"
                          maxLength={100}
                        />
                      </div>
                    )}
                    {settings?.show_lastname_field && (
                      <div className="space-y-2">
                        <Label htmlFor="last_name" className="text-sm font-medium">{content.lastName}</Label>
                        <Input
                          id="last_name"
                          value={formData.last_name}
                          onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                          className="h-12 border-border rounded-none focus:border-primary focus:ring-0"
                          maxLength={100}
                        />
                      </div>
                    )}
                  </div>

                  <div className={`space-y-2`}>
                    <Label htmlFor="email" className="text-sm font-medium">{t('email')} *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 border-border rounded-none focus:border-primary focus:ring-0"
                      required
                      maxLength={255}
                    />
                  </div>

                  {(settings?.show_phone_field || settings?.show_subject_field) && (
                    <div className="grid sm:grid-cols-2 gap-6">
                      {settings?.show_phone_field && (
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-medium">{t('phone')}</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="h-12 border-border rounded-none focus:border-primary focus:ring-0"
                            maxLength={30}
                          />
                        </div>
                      )}
                      {settings?.show_subject_field && (
                        <div className={`space-y-2 ${!settings?.show_phone_field ? 'sm:col-span-2' : ''}`}>
                          <Label htmlFor="subject" className="text-sm font-medium">{t('subject')}</Label>
                          <Input
                            id="subject"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="h-12 border-border rounded-none focus:border-primary focus:ring-0"
                            maxLength={200}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {settings?.show_message_field && (
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium">{t('message')}</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="min-h-[180px] border-border rounded-none focus:border-primary focus:ring-0 resize-none"
                        maxLength={5000}
                      />
                    </div>
                  )}

                  <button 
                    type="submit" 
                    className="premium-button group"
                    disabled={loading}
                  >
                    {loading ? t('loading') : t('sendMessage')}
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
