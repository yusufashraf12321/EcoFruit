import React from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  variant?: 'default' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ 
  variant = 'ghost', 
  size = 'sm' 
}) => {
  const { language, setLanguage } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={toggleLanguage}
      aria-label={`Switch to ${language === 'en' ? 'Arabic' : 'English'}`}
      data-testid="button-language-switcher"
      className="flex items-center gap-2"
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span className="font-medium">
        {language === 'en' ? 'عربي' : 'English'}
      </span>
    </Button>
  );
};

export default LanguageSwitcher;
