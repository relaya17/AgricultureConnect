import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, getTranslation, getLanguageName } from '@/lib/translations';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof import('@/lib/translations').Translations) => string;
  getLanguageName: (code: Language) => string;
  availableLanguages: Language[];
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
}

const LANGUAGE_STORAGE_KEY = 'agriculture-connect-language';
const LEGACY_LANGUAGE_STORAGE_KEY = 'agriconnect-language';
const availableLanguages: Language[] = ['he', 'ar', 'en', 'si', 'ta'];

const getDirection = (lang: Language): 'rtl' | 'ltr' =>
  lang === 'he' || lang === 'ar' ? 'rtl' : 'ltr';

const applyDocumentLanguage = (lang: Language) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = getDirection(lang);
};

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'he';
    const saved =
      (localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null) ||
      (localStorage.getItem(LEGACY_LANGUAGE_STORAGE_KEY) as Language | null);
    return saved && availableLanguages.includes(saved) ? saved : 'he';
  });
  
  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    localStorage.removeItem(LEGACY_LANGUAGE_STORAGE_KEY);
    applyDocumentLanguage(language);
  }, [language]);
  
  const t = (key: keyof import('@/lib/translations').Translations): string => {
    return getTranslation(language, key);
  };
  
  const value: TranslationContextType = {
    language,
    setLanguage,
    t,
    getLanguageName,
    availableLanguages
  };
  
  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
