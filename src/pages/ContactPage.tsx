import React, { useState, useEffect } from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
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
  show_phone_field: boolean;
  show_subject_field: boolean;
  show_message_field: boolean;
  enable_captcha: boolean;
  success_message_it: string;
  success_message_en: string;
  success_message_fr: string;
  success_message_es: string;
}

const contactSchema = z.object({
  name: z.string().trim().max(100, 'Name too long').optional(),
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
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  // Honeypot field - should remain empty
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_settings')
        .select('show_name_field, show_phone_field, show_subject_field, show_message_field, enable_captcha, success_message_it, success_message_en, success_message_fr, success_message_es')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      
      if (data) {
        setSettings({
          show_name_field: data.show_name_field ?? true,
          show_phone_field: data.show_phone_field ?? true,
          show_subject_field: data.show_subject_field ?? true,
          show_message_field: data.show_message_field ?? true,
          enable_captcha: data.enable_captcha ?? true,
          success_message_it: data.success_message_it || 'Grazie per averci contattato!',
          success_message_en: data.success_message_en || 'Thank you for contacting us!',
          success_message_fr: data.success_message_fr || 'Merci de nous avoir contactés!',
          success_message_es: data.success_message_es || '¡Gracias por contactarnos!'
        });
      } else {
        // Default settings if none exist
        setSettings({
          show_name_field: true,
          show_phone_field: true,
          show_subject_field: true,
          show_message_field: true,
          enable_captcha: true,
          success_message_it: 'Grazie per averci contattato!',
          success_message_en: 'Thank you for contacting us!',
          success_message_fr: 'Merci de nous avoir contactés!',
          success_message_es: '¡Gracias por contactarnos!'
        });
      }
    } catch (error) {
      console.error('Error fetching contact settings:', error);
      // Use defaults on error
      setSettings({
        show_name_field: true,
        show_phone_field: true,
        show_subject_field: true,
        show_message_field: true,
        enable_captcha: true,
        success_message_it: 'Grazie per averci contattato!',
        success_message_en: 'Thank you for contacting us!',
        success_message_fr: 'Merci de nous avoir contactés!',
        success_message_es: '¡Gracias por contactarnos!'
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

    // Honeypot check - if filled, it's a bot
    if (settings?.enable_captcha && honeypot) {
      // Silently reject but show success to fool bots
      toast({
        title: t('success'),
        description: getSuccessMessage()
      });
      return;
    }

    // Validate input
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

      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: t('error'),
        description: language === 'it' ? "Errore nell'invio del messaggio" :
                     language === 'en' ? 'Error sending message' :
                     language === 'fr' ? "Erreur lors de l'envoi du message" :
                     'Error al enviar el mensaje',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  if (settingsLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="animate-pulse text-center">{t('loading')}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            {t('contactUs')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'it' ? 'Hai domande? Siamo qui per aiutarti. Compila il modulo sottostante e ti risponderemo il prima possibile.' :
             language === 'en' ? 'Have questions? We are here to help. Fill out the form below and we will get back to you as soon as possible.' :
             language === 'fr' ? 'Des questions? Nous sommes là pour vous aider. Remplissez le formulaire ci-dessous et nous vous répondrons dès que possible.' :
             '¿Tienes preguntas? Estamos aquí para ayudarte. Completa el formulario a continuación y te responderemos lo antes posible.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card-elevated p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <p className="text-sm text-muted-foreground">info@sitevetrina.com</p>
                </div>
              </div>
            </div>

            <div className="card-elevated p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {t('phone')}
                  </h3>
                  <p className="text-sm text-muted-foreground">+39 02 1234567</p>
                </div>
              </div>
            </div>

            <div className="card-elevated p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {language === 'it' ? 'Indirizzo' :
                     language === 'en' ? 'Address' :
                     language === 'fr' ? 'Adresse' :
                     'Dirección'}
                  </h3>
                  <p className="text-sm text-muted-foreground">Via Roma 123, 00100 Roma</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card-elevated p-8 space-y-6">
              {/* Honeypot field - hidden from users, visible to bots */}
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
                    <Label htmlFor="name">{t('name')}</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === 'it' ? 'Mario Rossi' : 'John Doe'}
                      className="input-styled"
                      maxLength={100}
                    />
                  </div>
                )}
                <div className={`space-y-2 ${!settings?.show_name_field ? 'sm:col-span-2' : ''}`}>
                  <Label htmlFor="email">{t('email')} *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="input-styled"
                    required
                    maxLength={255}
                  />
                </div>
              </div>

              {(settings?.show_phone_field || settings?.show_subject_field) && (
                <div className="grid sm:grid-cols-2 gap-6">
                  {settings?.show_phone_field && (
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('phone')}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+39 123 456 7890"
                        className="input-styled"
                        maxLength={30}
                      />
                    </div>
                  )}
                  {settings?.show_subject_field && (
                    <div className={`space-y-2 ${!settings?.show_phone_field ? 'sm:col-span-2' : ''}`}>
                      <Label htmlFor="subject">{t('subject')}</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={language === 'it' ? 'Oggetto del messaggio' :
                                     language === 'en' ? 'Message subject' :
                                     language === 'fr' ? 'Sujet du message' :
                                     'Asunto del mensaje'}
                        className="input-styled"
                        maxLength={200}
                      />
                    </div>
                  )}
                </div>
              )}

              {settings?.show_message_field && (
                <div className="space-y-2">
                  <Label htmlFor="message">{t('message')}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={language === 'it' ? 'Scrivi il tuo messaggio...' :
                                 language === 'en' ? 'Write your message...' :
                                 language === 'fr' ? 'Écrivez votre message...' :
                                 'Escribe tu mensaje...'}
                    className="input-styled min-h-[150px]"
                    maxLength={5000}
                  />
                </div>
              )}

              <Button type="submit" className="btn-primary gap-2" disabled={loading}>
                <Send className="w-4 h-4" />
                {loading ? t('loading') : t('sendMessage')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
