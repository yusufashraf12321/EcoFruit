import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/hooks/useI18n';
import { I18nProvider } from '@/contexts/I18nContext';
import { AccessibilityProvider } from '@/contexts/AccessibilityContext';
import AccessibilityToolbar from '@/components/AccessibilityToolbar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface LayoutProps {
  children: React.ReactNode;
  showAccessibilityToolbar?: boolean;
}

const SkipLinks: React.FC = () => {
  const { t } = useI18n();
  
  return (
    <div className="sr-only focus:not-sr-only">
      <a 
        href="#main-content" 
        className="absolute top-4 left-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        data-testid="link-skip-content"
      >
        {t('accessibility.skip_to_content')}
      </a>
      <a 
        href="#navigation" 
        className="absolute top-4 left-32 z-50 bg-primary-600 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        data-testid="link-skip-navigation"
      >
        {t('accessibility.skip_to_navigation')}
      </a>
    </div>
  );
};

const LayoutContent: React.FC<LayoutProps> = ({ children, showAccessibilityToolbar = true }) => {
  const { direction } = useI18n();

  React.useEffect(() => {
    document.documentElement.setAttribute('dir', direction);
  }, [direction]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <SkipLinks />
      
      {showAccessibilityToolbar && <AccessibilityToolbar />}
      
      <Header />
      
      <main id="main-content" role="main" className="flex-1">
        {children}
      </main>
      
      <Footer />
      
      {/* Live region for screen reader announcements */}
      <div 
        id="sr-live-region" 
        className="sr-only" 
        aria-live="polite" 
        aria-atomic="true"
        data-testid="text-screen-reader-announcements"
      />
    </div>
  );
};

const Layout: React.FC<LayoutProps> = (props) => {
  return (
    <I18nProvider>
      <AccessibilityProvider>
        <LayoutContent {...props} />
      </AccessibilityProvider>
    </I18nProvider>
  );
};

export default Layout;
