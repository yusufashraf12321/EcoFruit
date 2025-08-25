import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { GraduationCap, Headphones, Wrench, Phone, MessageCircle, Video, Shield, Check } from 'lucide-react';

const Support: React.FC = () => {
  const { t } = useI18n();

  const supportOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our experts 24/7',
      action: 'Start Chat',
      color: 'bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400',
      buttonColor: 'bg-primary-600 hover:bg-primary-700'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us directly for immediate assistance',
      action: 'Call Now',
      color: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-900 dark:text-secondary-400',
      buttonColor: 'bg-secondary-600 hover:bg-secondary-700'
    },
    {
      icon: Video,
      title: 'Video Support',
      description: 'Visual support session with technical team',
      action: 'Schedule Session',
      color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
      buttonColor: 'bg-green-600 hover:bg-green-700'
    }
  ];

  const trainingPrograms = [
    {
      icon: GraduationCap,
      title: t('support.personal_training.title'),
      description: t('support.personal_training.description'),
      features: t('support.personal_training.features'),
      action: t('support.personal_training.cta'),
      color: 'bg-blue-500'
    },
    {
      icon: Headphones,
      title: t('support.support_247.title'),
      description: t('support.support_247.description'),
      features: t('support.support_247.features'),
      action: t('support.support_247.cta'),
      color: 'bg-green-500'
    },
    {
      icon: Wrench,
      title: t('support.warranty.title'),
      description: t('support.warranty.description'),
      features: t('support.warranty.features'),
      action: t('support.warranty.cta'),
      color: 'bg-orange-500'
    }
  ];

  const warrantyFeatures = [
    'Manufacturing defects warranty',
    'Free comprehensive maintenance',
    'Free software updates',
    'Immediate replacement in case of malfunction'
  ];

  return (
    <section 
      id="support" 
      className="py-20 bg-gray-50 dark:bg-gray-800" 
      role="region" 
      aria-labelledby="support-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 
            id="support-heading" 
            className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            {t('support.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('support.subtitle')}
          </p>
        </div>

        {/* Support Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {supportOptions.map((option, index) => (
            <Card 
              key={index}
              className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className={`w-16 h-16 ${option.color} rounded-2xl flex items-center justify-center mx-auto`}>
                  <option.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {option.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {option.description}
                  </p>
                </div>
                
                <Button 
                  className={`w-full ${option.buttonColor} text-white font-medium`}
                  data-testid={`button-${option.action.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {option.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Training Programs */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {trainingPrograms.map((program, index) => (
            <Card 
              key={index}
              className="bg-white dark:bg-gray-900 hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-8 space-y-6">
                <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center mx-auto`}>
                  <program.icon className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {program.description}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-2" role="list">
                  {Array.isArray(program.features) && program.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${program.color} text-white font-semibold hover:opacity-90 transition-opacity`}
                  data-testid={`button-${program.action.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {program.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Warranty Information */}
        <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border-2 border-primary-200 dark:border-primary-800">
          <CardContent className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  2-Year Comprehensive Warranty
                </h3>
                
                <ul className="space-y-4" role="list">
                  {warrantyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-secondary-500 flex-shrink-0" aria-hidden="true" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  size="lg"
                  className="bg-primary-600 hover:bg-primary-700 text-white font-semibold"
                  data-testid="button-learn-warranty"
                >
                  Learn More About Warranty
                </Button>
              </div>
              
              <div className="text-center lg:text-right">
                <div className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto">
                      <Shield className="w-8 h-8 text-white" aria-hidden="true" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                      Comprehensive Coverage
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      From manufacturing defects to software updates, we've got you covered
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Support;
