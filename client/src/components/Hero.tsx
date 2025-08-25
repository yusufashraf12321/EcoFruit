import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/hooks/useI18n';
import { Play, Shield, Award, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const { t } = useI18n();

  const trustBadges = [
    {
      icon: Shield,
      text: t('hero.trust_badges.wcag'),
      color: 'text-green-500'
    },
    {
      icon: Award,
      text: t('hero.trust_badges.fda'),
      color: 'text-blue-500'
    },
    {
      icon: Star,
      text: t('hero.trust_badges.rating'),
      color: 'text-yellow-500'
    }
  ];

  const coreFeatures = [
    {
      icon: '👥',
      text: t('features.person_recognition.title'),
      color: 'bg-primary-100 text-primary-600'
    },
    {
      icon: '🏃',
      text: t('features.movement_detection.title'),
      color: 'bg-secondary-100 text-secondary-600'
    },
    {
      icon: '🛡️',
      text: t('features.obstacle_detection.title'),
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: '📍',
      text: t('features.location_tracking.title'),
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <section 
      className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 lg:py-32 overflow-hidden"
      role="banner"
      aria-labelledby="hero-title"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10" aria-hidden="true" />
      
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-6">
              <h1 
                id="hero-title"
                className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
              >
                {t('hero.title')}
                <br />
                <span className="text-primary-600 dark:text-primary-400">
                  {t('hero.subtitle')}
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                {t('hero.description')}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
              {trustBadges.map((badge, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  <badge.icon className={`h-5 w-5 ${badge.color}`} aria-hidden="true" />
                  <span className="font-medium">{badge.text}</span>
                </div>
              ))}
            </div>

            {/* Core Features Pills */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {coreFeatures.map((feature, index) => (
                <Badge 
                  key={index}
                  variant="secondary" 
                  className={`px-4 py-2 text-sm font-medium ${feature.color} border-0`}
                >
                  <span className="mr-2" aria-hidden="true">{feature.icon}</span>
                  {feature.text}
                </Badge>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                data-testid="button-shop-now"
              >
                {t('hero.cta_primary')}
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-primary-500 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300"
                data-testid="button-watch-demo"
              >
                <Play className="w-5 h-5 mr-2" aria-hidden="true" />
                {t('hero.cta_secondary')}
              </Button>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 text-center lg:text-left">
              Free shipping • 2-year warranty • Free training included
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-3xl p-8 shadow-2xl">
              {/* Product Image Placeholder */}
              <div className="aspect-square bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <span className="text-4xl" role="img" aria-label="Smart glasses">👓</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Techno Vision Pro
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Revolutionary Smart Glasses
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Feature Cards */}
              <div className="absolute -top-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700 max-w-48">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg" role="img" aria-label="AI Vision">👁️</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Smart Vision
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      AI Technology
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700 max-w-48">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary-500 rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg" role="img" aria-label="Battery">🔋</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      12-Hour Battery
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Fast Charging
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
