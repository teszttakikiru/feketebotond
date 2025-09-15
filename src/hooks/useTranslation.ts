import { useState, useEffect } from 'react';
import { translations, Language, TranslationKey } from '../translations';

// Global state for language changes
let globalLanguage: Language = 'hu';
const listeners: Set<() => void> = new Set();

const notifyListeners = () => {
  console.log('Notifying all listeners, total listeners:', listeners.size);
  listeners.forEach(listener => {
    console.log('Calling listener');
    listener();
  });
};

export const useTranslation = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('botond-fitness-language');
    console.log('Saved language:', saved);
    globalLanguage = (saved as Language) || 'hu';
    return globalLanguage;
  });

  const [updateTrigger, setUpdateTrigger] = useState(0);

  useEffect(() => {
    console.log('Adding listener for component');
    const listener = () => {
      console.log('Listener called, updating language to:', globalLanguage);
      setCurrentLanguage(globalLanguage);
      setUpdateTrigger(prev => prev + 1); // Force re-render
    };
    listeners.add(listener);
    
    return () => {
      console.log('Removing listener for component');
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    console.log('Language changed to:', currentLanguage);
    localStorage.setItem('botond-fitness-language', currentLanguage);
    globalLanguage = currentLanguage;
  }, [currentLanguage]);

  const t = (key: TranslationKey): string => {
    const translation = translations[currentLanguage]?.[key] || translations.hu[key] || key;
    console.log(`Translation for ${key}:`, translation, 'Language:', currentLanguage);
    return translation;
  };

  const changeLanguage = (language: Language) => {
    console.log('Changing language to:', language);
    globalLanguage = language;
    localStorage.setItem('botond-fitness-language', language);
    setCurrentLanguage(language);
    setUpdateTrigger(prev => prev + 1); // Force re-render
    notifyListeners();
  };

  return {
    t,
    currentLanguage,
    changeLanguage,
    updateTrigger // Expose trigger for components that need forced re-renders
  };
};