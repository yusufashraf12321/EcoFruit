import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useI18n } from '@/hooks/useI18n';
import { 
  Type, 
  Sun, 
  Volume2, 
  Globe, 
  RotateCcw,
  Minus,
  Plus 
} from 'lucide-react';

const AccessibilityToolbar: React.FC = () => {
  const { settings, updateSettings, resetSettings } = useAccessibility();
  const { t, language, setLanguage } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const adjustFontSize = (increment: boolean) => {
    const newSize = increment 
      ? Math.min(settings.fontSize + 2, 24) 
      : Math.max(settings.fontSize - 2, 12);
    updateSettings({ fontSize: newSize });
  };

  return (
    <div 
      role="toolbar" 
      aria-label={t('accessibility.toolbar_title')}
      className="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-2"
    >
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-center gap-2 text-sm">
        {/* Font Size Controls */}
        <div className="flex items-center gap-1 bg-white dark:bg-gray-700 rounded-lg p-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => adjustFontSize(false)}
            aria-label={t('accessibility.font_size') + ' - ' + t('common.previous')}
            data-testid="button-decrease-font"
            className="h-8 w-8 p-0"
          >
            <Minus className="h-4 w-4" />
          </Button>
          
          <Badge variant="secondary" className="mx-1">
            <Type className="h-3 w-3 mr-1" aria-hidden="true" />
            {settings.fontSize}px
          </Badge>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => adjustFontSize(true)}
            aria-label={t('accessibility.font_size') + ' - ' + t('common.next')}
            data-testid="button-increase-font"
            className="h-8 w-8 p-0"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* High Contrast Toggle */}
        <Button
          variant={settings.highContrast ? "default" : "ghost"}
          size="sm"
          onClick={() => updateSettings({ highContrast: !settings.highContrast })}
          aria-label={`${t('accessibility.high_contrast')} - ${settings.highContrast ? t('common.yes') : t('common.no')}`}
          data-testid="button-toggle-contrast"
          className="h-8"
        >
          <Sun className="h-4 w-4 mr-2" aria-hidden="true" />
          {t('accessibility.high_contrast')}
        </Button>

        {/* Audio Guide Toggle */}
        <Button
          variant={settings.audioGuide ? "default" : "ghost"}
          size="sm"
          onClick={() => updateSettings({ audioGuide: !settings.audioGuide })}
          aria-label={`${t('accessibility.audio_guide')} - ${settings.audioGuide ? t('common.yes') : t('common.no')}`}
          data-testid="button-toggle-audio"
          className="h-8"
        >
          <Volume2 className="h-4 w-4 mr-2" aria-hidden="true" />
          {t('accessibility.audio_guide')}
        </Button>

        {/* Language Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleLanguage}
          aria-label={`${t('accessibility.language')} - ${language === 'en' ? 'العربية' : 'English'}`}
          data-testid="button-toggle-language"
          className="h-8"
        >
          <Globe className="h-4 w-4 mr-2" aria-hidden="true" />
          {language === 'en' ? 'عربي' : 'English'}
        </Button>

        {/* Reset Settings */}
        <Button
          variant="ghost"
          size="sm"
          onClick={resetSettings}
          aria-label={t('accessibility.reset')}
          data-testid="button-reset-accessibility"
          className="h-8"
        >
          <RotateCcw className="h-4 w-4 mr-2" aria-hidden="true" />
          {t('accessibility.reset')}
        </Button>
      </div>
    </div>
  );
};

export default AccessibilityToolbar;
