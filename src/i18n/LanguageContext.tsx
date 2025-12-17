import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, TranslationKey } from './translations';
import { supabase } from '@/integrations/supabase/client';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  availableLanguages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getBrowserLanguage = (): Language | null => {
  const browserLang = navigator.language.split('-')[0].toLowerCase();
  const supportedLanguages: Language[] = ['it', 'en', 'fr', 'es'];
  if (supportedLanguages.includes(browserLang as Language)) {
    return browserLang as Language;
  }
  return null;
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('it');
  const [initialized, setInitialized] = useState(false);

  const availableLanguages: Language[] = ['it', 'en', 'fr', 'es'];

  useEffect(() => {
    const initializeLanguage = async () => {
      // Check if user has a saved preference
      const savedLanguage = localStorage.getItem('preferred-language') as Language | null;
      
      if (savedLanguage && availableLanguages.includes(savedLanguage)) {
        setLanguageState(savedLanguage);
        setInitialized(true);
        return;
      }

      // No saved preference, fetch site settings for default language and active languages
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('default_language, active_languages')
          .limit(1)
          .maybeSingle();

        if (error) throw error;

        const defaultLang: Language = (data?.default_language as Language) || 'it';
        const activeLanguages: Language[] = (data?.active_languages as Language[]) || ['it', 'en', 'fr', 'es'];

        // Try to use browser language if it's in the active languages list
        const browserLang = getBrowserLanguage();
        if (browserLang && activeLanguages.includes(browserLang)) {
          setLanguageState(browserLang);
          localStorage.setItem('preferred-language', browserLang);
        } else {
          // Use default language
          setLanguageState(defaultLang);
          localStorage.setItem('preferred-language', defaultLang);
        }
      } catch (error) {
        console.error('Error fetching language settings:', error);
        // Fallback to browser language or Italian
        const browserLang = getBrowserLanguage();
        setLanguageState(browserLang || 'it');
      }
      
      setInitialized(true);
    };

    initializeLanguage();
  }, []);

  useEffect(() => {
    if (initialized) {
      document.documentElement.lang = language;
    }
  }, [language, initialized]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('preferred-language', lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.it[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, availableLanguages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
