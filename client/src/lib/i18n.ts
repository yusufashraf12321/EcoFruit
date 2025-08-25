import { translations } from '@/data/translations';

export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export const getDirection = (language: Language): Direction => {
  return language === 'ar' ? 'rtl' : 'ltr';
};

export const getBrowserLanguage = (): Language => {
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'ar' ? 'ar' : 'en';
};

export const formatCurrency = (amount: number, language: Language = 'en'): string => {
  const currency = language === 'ar' ? 'جنيه' : 'EGP';
  const formatted = amount.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG');
  
  return language === 'ar' ? `${formatted} ${currency}` : `${currency} ${formatted}`;
};

export const formatNumber = (num: number, language: Language = 'en'): string => {
  return num.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG');
};

// Helper to get nested translation
export const getNestedTranslation = (obj: any, path: string): string | undefined => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

// Translation function with parameter substitution
export const translate = (language: Language, key: string, params?: Record<string, string | number>): string => {
  const translation = getNestedTranslation(translations[language], key);
  
  if (!translation) {
    console.warn(`Translation missing for key: ${key} in language: ${language}`);
    return key; // Return the key itself as fallback
  }

  if (!params) {
    return translation;
  }

  // Replace parameters in the translation
  return Object.entries(params).reduce((text, [param, value]) => {
    return text.replace(new RegExp(`{{${param}}}`, 'g'), String(value));
  }, translation);
};
