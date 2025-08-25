import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';
import { Users, Zap, Shield, MapPin } from 'lucide-react';

const Features: React.FC = () => {
  const { t } = useI18n();

  const features = [
    {
      icon: Users,
      title: t('features.person_recognition.title'),
      description: t('features.person_recognition.description'),
      image: '👥',
      color: 'bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400',
      hoverColor: 'hover:bg-primary-50 dark:hover:bg-primary-900/20'
    },
    {
      icon: Zap,
      title: t('features.movement_detection.title'),
      description: t('features.movement_detection.description'),
      image: '🏃',
      color: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-900 dark:text-secondary-400',
      hoverColor: 'hover:bg-secondary-50 dark:hover:bg-secondary-900/20'
    },
    {
      icon: Shield,
      title: t('features.obstacle_detection.title'),
      description: t('features.obstacle_detection.description'),
      image: '🛡️',
      color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
      hoverColor: 'hover:bg-green-50 dark:hover:bg-green-900/20'
    },
    {
      icon: MapPin,
      title: t('features.location_tracking.title'),
      description: t('features.location_tracking.description'),
      image: '📍',
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400',
      hoverColor: 'hover:bg-orange-50 dark:hover:bg-orange-900/20'
    }
  ];

  return (
    <section 
      id="features" 
      className="py-20 bg-white dark:bg-gray-900" 
      role="region" 
      aria-labelledby="features-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 
            id="features-heading" 
            className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`group text-center p-8 border border-gray-200 dark:border-gray-700 ${feature.hoverColor} transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl`}
            >
              <CardContent className="p-0 space-y-6">
                {/* Feature Image/Icon */}
                <div className="space-y-4">
                  <div className="relative">
                    <div className="aspect-video bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-6 overflow-hidden">
                      <span className="text-6xl" role="img" aria-hidden="true">
                        {feature.image}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                  <button 
                    className="text-primary-500 font-semibold hover:text-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                    data-testid={`button-learn-more-${index}`}
                  >
                    {t('common.view')} →
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
