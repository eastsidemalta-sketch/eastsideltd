import React, { useState, useEffect } from 'react';
import { Save, Settings, Mail, Eye, EyeOff, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface ContactSettings {
  id: string;
  contact_email: string;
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

const translations = {
  contactSettings: { it: 'Impostazioni Contatti', en: 'Contact Settings', fr: 'Paramètres de Contact', es: 'Configuración de Contacto' },
  receivingEmail: { it: 'Email di Ricezione', en: 'Receiving Email', fr: 'Email de Réception', es: 'Email de Recepción' },
  emailDescription: { it: 'Indirizzo email per ricevere i messaggi', en: 'Email address to receive messages', fr: 'Adresse email pour recevoir les messages', es: 'Dirección de email para recibir mensajes' },
  formFields: { it: 'Campi del Modulo', en: 'Form Fields', fr: 'Champs du Formulaire', es: 'Campos del Formulario' },
  formFieldsDescription: { it: 'Seleziona quali campi mostrare nel modulo di contatto', en: 'Select which fields to show in the contact form', fr: 'Sélectionnez les champs à afficher dans le formulaire de contact', es: 'Selecciona qué campos mostrar en el formulario de contacto' },
  nameField: { it: 'Campo Nome', en: 'Name Field', fr: 'Champ Nom', es: 'Campo Nombre' },
  phoneField: { it: 'Campo Telefono', en: 'Phone Field', fr: 'Champ Téléphone', es: 'Campo Teléfono' },
  subjectField: { it: 'Campo Oggetto', en: 'Subject Field', fr: 'Champ Sujet', es: 'Campo Asunto' },
  messageField: { it: 'Campo Messaggio', en: 'Message Field', fr: 'Champ Message', es: 'Campo Mensaje' },
  antiSpam: { it: 'Protezione Anti-Spam', en: 'Anti-Spam Protection', fr: 'Protection Anti-Spam', es: 'Protección Anti-Spam' },
  enableCaptcha: { it: 'Abilita Captcha Nascosto', en: 'Enable Hidden Captcha', fr: 'Activer le Captcha Caché', es: 'Habilitar Captcha Oculto' },
  captchaDescription: { it: 'Protezione invisibile contro bot e spam (honeypot)', en: 'Invisible protection against bots and spam (honeypot)', fr: 'Protection invisible contre les bots et le spam (honeypot)', es: 'Protección invisible contra bots y spam (honeypot)' },
  successMessage: { it: 'Messaggio di Conferma', en: 'Success Message', fr: 'Message de Confirmation', es: 'Mensaje de Confirmación' },
  errorLoading: { it: 'Errore nel caricamento delle impostazioni', en: 'Error loading settings', fr: 'Erreur lors du chargement des paramètres', es: 'Error al cargar la configuración' },
  savedSuccess: { it: 'Impostazioni salvate con successo', en: 'Settings saved successfully', fr: 'Paramètres enregistrés avec succès', es: 'Configuración guardada con éxito' },
  errorSaving: { it: 'Errore nel salvataggio', en: 'Error saving', fr: 'Erreur lors de l\'enregistrement', es: 'Error al guardar' },
  errorLoadingShort: { it: 'Errore nel caricamento', en: 'Error loading', fr: 'Erreur de chargement', es: 'Error de carga' },
};

const AdminContactSettings: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<ContactSettings | null>(null);

  const tr = (key: keyof typeof translations) => translations[key][language as keyof typeof translations[typeof key]] || translations[key].en;

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      
      if (data) {
        setSettings({
          id: data.id,
          contact_email: data.contact_email,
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
        // Create default settings if none exist
        const { data: newData, error: insertError } = await supabase
          .from('contact_settings')
          .insert({
            contact_email: 'admin@example.com',
            show_name_field: true,
            show_phone_field: true,
            show_subject_field: true,
            show_message_field: true,
            enable_captcha: true
          })
          .select()
          .single();

        if (insertError) throw insertError;
        if (newData) {
          setSettings({
            id: newData.id,
            contact_email: newData.contact_email,
            show_name_field: newData.show_name_field ?? true,
            show_phone_field: newData.show_phone_field ?? true,
            show_subject_field: newData.show_subject_field ?? true,
            show_message_field: newData.show_message_field ?? true,
            enable_captcha: newData.enable_captcha ?? true,
            success_message_it: newData.success_message_it || 'Grazie per averci contattato!',
            success_message_en: newData.success_message_en || 'Thank you for contacting us!',
            success_message_fr: newData.success_message_fr || 'Merci de nous avoir contactés!',
            success_message_es: newData.success_message_es || '¡Gracias por contactarnos!'
          });
        }
      }
    } catch (error) {
      console.error('Error fetching contact settings:', error);
      toast({
        title: t('error'),
        description: tr('errorLoading'),
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('contact_settings')
        .update({
          contact_email: settings.contact_email,
          show_name_field: settings.show_name_field,
          show_phone_field: settings.show_phone_field,
          show_subject_field: settings.show_subject_field,
          show_message_field: settings.show_message_field,
          enable_captcha: settings.enable_captcha,
          success_message_it: settings.success_message_it,
          success_message_en: settings.success_message_en,
          success_message_fr: settings.success_message_fr,
          success_message_es: settings.success_message_es
        })
        .eq('id', settings.id);

      if (error) throw error;

      toast({
        title: t('success'),
        description: tr('savedSuccess')
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: t('error'),
        description: tr('errorSaving'),
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  if (!settings) {
    return <div className="text-muted-foreground">
      {tr('errorLoadingShort')}
    </div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">
          {tr('contactSettings')}
        </h1>
        <Button onClick={handleSave} disabled={saving} className="btn-primary gap-2">
          <Save className="w-4 h-4" />
          {saving ? t('loading') : t('save')}
        </Button>
      </div>

      <div className="grid gap-6">
        {/* Email Settings */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" />
            {tr('receivingEmail')}
          </h2>
          <div className="space-y-2">
            <Label htmlFor="contactEmail">
              {tr('emailDescription')}
            </Label>
            <Input
              id="contactEmail"
              type="email"
              value={settings.contact_email}
              onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
              className="input-styled max-w-md"
            />
          </div>
        </div>

        {/* Form Fields */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            {tr('formFields')}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            {tr('formFieldsDescription')}
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {settings.show_name_field ? <Eye className="w-4 h-4 text-primary" /> : <EyeOff className="w-4 h-4 text-muted-foreground" />}
                <Label htmlFor="showName" className="cursor-pointer">
                  {tr('nameField')}
                </Label>
              </div>
              <Switch
                id="showName"
                checked={settings.show_name_field}
                onCheckedChange={(checked) => setSettings({ ...settings, show_name_field: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {settings.show_phone_field ? <Eye className="w-4 h-4 text-primary" /> : <EyeOff className="w-4 h-4 text-muted-foreground" />}
                <Label htmlFor="showPhone" className="cursor-pointer">
                  {tr('phoneField')}
                </Label>
              </div>
              <Switch
                id="showPhone"
                checked={settings.show_phone_field}
                onCheckedChange={(checked) => setSettings({ ...settings, show_phone_field: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {settings.show_subject_field ? <Eye className="w-4 h-4 text-primary" /> : <EyeOff className="w-4 h-4 text-muted-foreground" />}
                <Label htmlFor="showSubject" className="cursor-pointer">
                  {tr('subjectField')}
                </Label>
              </div>
              <Switch
                id="showSubject"
                checked={settings.show_subject_field}
                onCheckedChange={(checked) => setSettings({ ...settings, show_subject_field: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {settings.show_message_field ? <Eye className="w-4 h-4 text-primary" /> : <EyeOff className="w-4 h-4 text-muted-foreground" />}
                <Label htmlFor="showMessage" className="cursor-pointer">
                  {tr('messageField')}
                </Label>
              </div>
              <Switch
                id="showMessage"
                checked={settings.show_message_field}
                onCheckedChange={(checked) => setSettings({ ...settings, show_message_field: checked })}
              />
            </div>
          </div>
        </div>

        {/* Captcha */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            {tr('antiSpam')}
          </h2>
          
          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div>
              <Label htmlFor="enableCaptcha" className="cursor-pointer">
                {tr('enableCaptcha')}
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                {tr('captchaDescription')}
              </p>
            </div>
            <Switch
              id="enableCaptcha"
              checked={settings.enable_captcha}
              onCheckedChange={(checked) => setSettings({ ...settings, enable_captcha: checked })}
            />
          </div>
        </div>

        {/* Success Messages */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4">
            {tr('successMessage')}
          </h2>
          
          <Tabs defaultValue="it">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="it">IT</TabsTrigger>
              <TabsTrigger value="en">EN</TabsTrigger>
              <TabsTrigger value="fr">FR</TabsTrigger>
              <TabsTrigger value="es">ES</TabsTrigger>
            </TabsList>

            <TabsContent value="it" className="mt-4">
              <Input
                value={settings.success_message_it}
                onChange={(e) => setSettings({ ...settings, success_message_it: e.target.value })}
                className="input-styled"
              />
            </TabsContent>
            <TabsContent value="en" className="mt-4">
              <Input
                value={settings.success_message_en}
                onChange={(e) => setSettings({ ...settings, success_message_en: e.target.value })}
                className="input-styled"
              />
            </TabsContent>
            <TabsContent value="fr" className="mt-4">
              <Input
                value={settings.success_message_fr}
                onChange={(e) => setSettings({ ...settings, success_message_fr: e.target.value })}
                className="input-styled"
              />
            </TabsContent>
            <TabsContent value="es" className="mt-4">
              <Input
                value={settings.success_message_es}
                onChange={(e) => setSettings({ ...settings, success_message_es: e.target.value })}
                className="input-styled"
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AdminContactSettings;
