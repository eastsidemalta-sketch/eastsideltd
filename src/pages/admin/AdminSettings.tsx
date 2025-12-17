import React, { useState, useEffect } from 'react';
import { Save, Globe, Clock, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import ImageUpload from '@/components/admin/ImageUpload';
import SaveConfirmationDialog from '@/components/admin/SaveConfirmationDialog';

const timezones = [
  'Europe/Rome',
  'Europe/London',
  'Europe/Paris',
  'Europe/Madrid',
  'Europe/Berlin',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Tokyo',
];

const languageOptions: { code: SiteLanguage; name: string }[] = [
  { code: 'it', name: 'Italiano' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
];

type SiteLanguage = 'it' | 'en' | 'fr' | 'es';

interface SiteSettings {
  id: string;
  site_name: string;
  site_logo_url: string | null;
  admin_email: string;
  admin_url_slug: string;
  timezone: string;
  active_languages: SiteLanguage[];
  default_language: SiteLanguage;
}

const AdminSettings: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const { isSuperAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setSettings({
          ...data,
          active_languages: data.active_languages || ['it'],
          default_language: data.default_language || 'it'
        });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel caricamento delle impostazioni' : 'Error loading settings',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmSave = async () => {
    if (!settings) return;
    setSaving(true);
    setShowConfirmDialog(false);

    try {
      const { error } = await supabase
        .from('site_settings')
        .update({
          site_name: settings.site_name,
          site_logo_url: settings.site_logo_url,
          admin_email: settings.admin_email,
          admin_url_slug: settings.admin_url_slug,
          timezone: settings.timezone,
          active_languages: settings.active_languages,
          default_language: settings.default_language
        })
        .eq('id', settings.id);

      if (error) throw error;

      toast({
        title: t('success'),
        description: language === 'it' ? 'Impostazioni salvate con successo' : 'Settings saved successfully'
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel salvataggio' : 'Error saving',
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleLanguage = (langCode: SiteLanguage) => {
    if (!settings) return;
    const current = settings.active_languages;
    const updated = current.includes(langCode)
      ? current.filter(l => l !== langCode)
      : [...current, langCode];
    
    if (updated.length === 0) return; // At least one language required
    
    // If removing the default language, set a new default
    let newDefault = settings.default_language;
    if (!updated.includes(settings.default_language)) {
      newDefault = updated[0];
    }
    
    setSettings({ ...settings, active_languages: updated, default_language: newDefault });
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  if (!settings) {
    return <div className="text-muted-foreground">
      {language === 'it' ? 'Nessuna impostazione trovata' : 'No settings found'}
    </div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">{t('settings')}</h1>
        <Button onClick={handleSaveClick} disabled={saving} className="btn-primary gap-2">
          <Save className="w-4 h-4" />
          {saving ? t('loading') : t('save')}
        </Button>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            {language === 'it' ? 'Impostazioni Generali' : 'General Settings'}
          </h2>
          
          <div className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">{t('siteName')}</Label>
                <Input
                  id="siteName"
                  value={settings.site_name}
                  onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                  className="input-styled"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminEmail">{t('adminEmail')}</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={settings.admin_email}
                  onChange={(e) => setSettings({ ...settings, admin_email: e.target.value })}
                  className="input-styled"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t('siteLogo')}</Label>
              <ImageUpload
                value={settings.site_logo_url}
                onChange={(url) => setSettings({ ...settings, site_logo_url: url })}
                folder="logos"
              />
            </div>

            {isSuperAdmin && (
              <div className="space-y-2">
                <Label htmlFor="adminSlug">
                  {language === 'it' ? 'URL Admin (slug)' : 'Admin URL (slug)'}
                </Label>
                <Input
                  id="adminSlug"
                  value={settings.admin_url_slug}
                  onChange={(e) => setSettings({ ...settings, admin_url_slug: e.target.value })}
                  className="input-styled"
                />
              </div>
            )}
          </div>
        </div>

        {/* Timezone */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            {t('timezone')}
          </h2>
          
          <Select
            value={settings.timezone}
            onValueChange={(value) => setSettings({ ...settings, timezone: value })}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {timezones.map((tz) => (
                <SelectItem key={tz} value={tz}>{tz}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Languages */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Languages className="w-5 h-5 text-primary" />
            {t('activeLanguages')}
          </h2>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {languageOptions.map((lang) => (
              <div
                key={lang.code}
                className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <Checkbox
                  id={`lang-${lang.code}`}
                  checked={settings.active_languages.includes(lang.code)}
                  onCheckedChange={() => toggleLanguage(lang.code)}
                />
                <Label htmlFor={`lang-${lang.code}`} className="cursor-pointer flex-1">
                  {lang.name}
                </Label>
              </div>
            ))}
          </div>

          {/* Default Language */}
          <div className="pt-4 border-t border-border">
            <h3 className="text-md font-medium mb-3">
              {language === 'it' ? 'Lingua di Default' : 
               language === 'fr' ? 'Langue par Défaut' :
               language === 'es' ? 'Idioma Predeterminado' : 'Default Language'}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {language === 'it' 
                ? 'Questa lingua verrà usata quando la lingua del browser non è nella lista delle lingue attive.'
                : language === 'fr' ? "Cette langue sera utilisée lorsque la langue du navigateur n'est pas dans la liste des langues actives."
                : language === 'es' ? 'Este idioma se usará cuando el idioma del navegador no esté en la lista de idiomas activos.'
                : "This language will be used when the browser language is not in the list of active languages."}
            </p>
            <Select
              value={settings.default_language}
              onValueChange={(value: SiteLanguage) => setSettings({ ...settings, default_language: value })}
            >
              <SelectTrigger className="w-full max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languageOptions
                  .filter(lang => settings.active_languages.includes(lang.code))
                  .map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <SaveConfirmationDialog
        open={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        onConfirm={handleConfirmSave}
        saving={saving}
      />
    </div>
  );
};

export default AdminSettings;
