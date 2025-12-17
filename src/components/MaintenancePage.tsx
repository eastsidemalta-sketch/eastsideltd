import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import logoEastside from '@/assets/logo-eastside.jpg';

interface MaintenanceSettings {
  site_logo_url: string | null;
  maintenance_message_it: string | null;
  maintenance_message_en: string | null;
  maintenance_message_fr: string | null;
  maintenance_message_es: string | null;
}

export const MaintenancePage: React.FC = () => {
  const { language } = useLanguage();
  const [settings, setSettings] = useState<MaintenanceSettings | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase
        .from('site_settings')
        .select('site_logo_url, maintenance_message_it, maintenance_message_en, maintenance_message_fr, maintenance_message_es')
        .single();
      
      if (data) setSettings(data);
    };
    fetchSettings();
  }, []);

  const getMessage = () => {
    if (!settings) return '';
    const key = `maintenance_message_${language}` as keyof MaintenanceSettings;
    return (settings[key] as string) || settings.maintenance_message_it || '';
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="text-center max-w-lg">
        <img 
          src={settings?.site_logo_url || logoEastside} 
          alt="Logo" 
          className="h-32 md:h-40 mx-auto mb-8 object-contain"
        />
        <p className="text-lg md:text-xl text-foreground font-medium">
          {getMessage()}
        </p>
      </div>
    </div>
  );
};
