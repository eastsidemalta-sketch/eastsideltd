import React, { useState, useEffect } from 'react';
import { Cookie, Settings, Shield, BarChart3, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

interface CookieSettings {
  cookie_policy_url: string | null;
  privacy_policy_url: string | null;
  banner_text_it: string | null;
  banner_text_en: string | null;
  banner_text_fr: string | null;
  banner_text_es: string | null;
}

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  timestamp: '',
};

const translations = {
  it: {
    title: 'Gestione Cookie',
    description: 'Utilizziamo i cookie per migliorare la tua esperienza. Puoi personalizzare le tue preferenze qui sotto.',
    necessary: 'Cookie Necessari',
    necessaryDesc: 'Essenziali per il funzionamento del sito. Non possono essere disattivati.',
    analytics: 'Cookie Analitici',
    analyticsDesc: 'Ci aiutano a capire come utilizzi il sito per migliorarlo.',
    marketing: 'Cookie Marketing',
    marketingDesc: 'Utilizzati per mostrarti pubblicità pertinenti ai tuoi interessi.',
    acceptAll: 'Accetta tutti',
    acceptSelected: 'Salva preferenze',
    rejectAll: 'Rifiuta non essenziali',
    customize: 'Personalizza',
    privacyPolicy: 'Privacy Policy',
    cookiePolicy: 'Cookie Policy',
    managePreferences: 'Gestisci preferenze cookie',
  },
  en: {
    title: 'Cookie Management',
    description: 'We use cookies to improve your experience. You can customize your preferences below.',
    necessary: 'Necessary Cookies',
    necessaryDesc: 'Essential for the website to function. Cannot be disabled.',
    analytics: 'Analytics Cookies',
    analyticsDesc: 'Help us understand how you use the site to improve it.',
    marketing: 'Marketing Cookies',
    marketingDesc: 'Used to show you relevant ads based on your interests.',
    acceptAll: 'Accept all',
    acceptSelected: 'Save preferences',
    rejectAll: 'Reject non-essential',
    customize: 'Customize',
    privacyPolicy: 'Privacy Policy',
    cookiePolicy: 'Cookie Policy',
    managePreferences: 'Manage cookie preferences',
  },
  fr: {
    title: 'Gestion des cookies',
    description: 'Nous utilisons des cookies pour améliorer votre expérience. Vous pouvez personnaliser vos préférences ci-dessous.',
    necessary: 'Cookies nécessaires',
    necessaryDesc: 'Essentiels au fonctionnement du site. Ne peuvent pas être désactivés.',
    analytics: 'Cookies analytiques',
    analyticsDesc: 'Nous aident à comprendre comment vous utilisez le site pour l\'améliorer.',
    marketing: 'Cookies marketing',
    marketingDesc: 'Utilisés pour vous montrer des publicités pertinentes.',
    acceptAll: 'Tout accepter',
    acceptSelected: 'Enregistrer les préférences',
    rejectAll: 'Refuser les non essentiels',
    customize: 'Personnaliser',
    privacyPolicy: 'Politique de confidentialité',
    cookiePolicy: 'Politique des cookies',
    managePreferences: 'Gérer les préférences de cookies',
  },
  es: {
    title: 'Gestión de cookies',
    description: 'Utilizamos cookies para mejorar tu experiencia. Puedes personalizar tus preferencias a continuación.',
    necessary: 'Cookies necesarias',
    necessaryDesc: 'Esenciales para el funcionamiento del sitio. No se pueden desactivar.',
    analytics: 'Cookies analíticas',
    analyticsDesc: 'Nos ayudan a entender cómo usas el sitio para mejorarlo.',
    marketing: 'Cookies de marketing',
    marketingDesc: 'Se utilizan para mostrarte anuncios relevantes según tus intereses.',
    acceptAll: 'Aceptar todas',
    acceptSelected: 'Guardar preferencias',
    rejectAll: 'Rechazar no esenciales',
    customize: 'Personalizar',
    privacyPolicy: 'Política de privacidad',
    cookiePolicy: 'Política de cookies',
    managePreferences: 'Gestionar preferencias de cookies',
  },
};

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
  const [settings, setSettings] = useState<CookieSettings | null>(null);
  const { language } = useLanguage();
  
  const t = translations[language] || translations.it;

  useEffect(() => {
    const loadSettings = async () => {
      const { data } = await supabase
        .from('cookie_settings')
        .select('*')
        .limit(1)
        .single();
      
      if (data) {
        setSettings(data);
      }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('cookie-preferences');
    if (!stored) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(stored);
        setPreferences(parsed);
      } catch {
        setIsVisible(true);
      }
    }
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    const withTimestamp = { ...prefs, timestamp: new Date().toISOString() };
    localStorage.setItem('cookie-preferences', JSON.stringify(withTimestamp));
    setPreferences(withTimestamp);
    setIsVisible(false);
    setShowDetails(false);
  };

  const handleAcceptAll = () => {
    savePreferences({ necessary: true, analytics: true, marketing: true, timestamp: '' });
  };

  const handleRejectNonEssential = () => {
    savePreferences({ necessary: true, analytics: false, marketing: false, timestamp: '' });
  };

  const handleSaveSelected = () => {
    savePreferences(preferences);
  };

  // Exposed function to open preferences from footer
  useEffect(() => {
    (window as any).openCookiePreferences = () => {
      setShowDetails(true);
      setIsVisible(true);
    };
    return () => {
      delete (window as any).openCookiePreferences;
    };
  }, []);

  if (!isVisible && !showDetails) return null;

  return (
    <>
      {/* Initial Banner */}
      {isVisible && !showDetails && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
          <div className="container mx-auto max-w-4xl">
            <div className="bg-card rounded-xl shadow-2xl border border-border p-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <Cookie className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.description}
                    </p>
                    <div className="flex gap-3 mt-2 text-xs">
                      {settings?.privacy_policy_url && (
                        <a 
                          href={settings.privacy_policy_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {t.privacyPolicy}
                        </a>
                      )}
                      {settings?.cookie_policy_url && (
                        <a 
                          href={settings.cookie_policy_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {t.cookiePolicy}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:justify-end">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setShowDetails(true)}
                    className="gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    {t.customize}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleRejectNonEssential}
                  >
                    {t.rejectAll}
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={handleAcceptAll}
                  >
                    {t.acceptAll}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Preferences Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="w-[95vw] max-w-md sm:max-w-lg mx-auto max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Cookie className="w-5 h-5" />
              {t.title}
            </DialogTitle>
            <DialogDescription>
              {t.description}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Necessary Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 rounded-lg bg-muted/50">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-sm">{t.necessary}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.necessaryDesc}</p>
                </div>
              </div>
              <Switch checked={true} disabled />
            </div>

            {/* Analytics Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 rounded-lg bg-muted/50">
              <div className="flex items-start gap-3">
                <BarChart3 className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-sm">{t.analytics}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.analyticsDesc}</p>
                </div>
              </div>
              <Switch 
                checked={preferences.analytics} 
                onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, analytics: checked }))}
              />
            </div>

            {/* Marketing Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 rounded-lg bg-muted/50">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-sm">{t.marketing}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.marketingDesc}</p>
                </div>
              </div>
              <Switch 
                checked={preferences.marketing} 
                onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, marketing: checked }))}
              />
            </div>

            {/* Policy Links */}
            <div className="flex gap-4 pt-2 text-xs justify-center">
              {settings?.privacy_policy_url && (
                <a 
                  href={settings.privacy_policy_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {t.privacyPolicy}
                </a>
              )}
              {settings?.cookie_policy_url && (
                <a 
                  href={settings.cookie_policy_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {t.cookiePolicy}
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
            <Button variant="outline" size="sm" onClick={handleRejectNonEssential}>
              {t.rejectAll}
            </Button>
            <Button variant="outline" size="sm" onClick={handleSaveSelected}>
              {t.acceptSelected}
            </Button>
            <Button size="sm" onClick={handleAcceptAll}>
              {t.acceptAll}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

// Export a function to get current cookie preferences
export const getCookiePreferences = (): CookiePreferences | null => {
  const stored = localStorage.getItem('cookie-preferences');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
};

// Export a function to check if a specific cookie category is allowed
export const isCookieAllowed = (category: 'necessary' | 'analytics' | 'marketing'): boolean => {
  const prefs = getCookiePreferences();
  if (!prefs) return category === 'necessary';
  return prefs[category];
};
