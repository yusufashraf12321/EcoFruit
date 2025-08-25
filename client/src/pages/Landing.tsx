import React from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { Card, CardContent } from '@/components/ui/card';
import { Glasses, Shield, Users, Zap } from 'lucide-react';

const Landing: React.FC = () => {
  const { t } = useI18n();

  const features = [
    {
      icon: Glasses,
      title: 'Smart Technology',
      description: 'AI-powered smart glasses with advanced features'
    },
    {
      icon: Shield,
      title: 'Accessibility First',
      description: 'WCAG 2.2 AA compliant with comprehensive accessibility features'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Supporting independence for the visually impaired community'
    },
    {
      icon: Zap,
      title: 'Easy to Use',
      description: 'Intuitive interface with voice guidance and training'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Logo */}
            <div className="flex items-center justify-center space-x-3 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center">
                <Glasses className="w-10 h-10 text-white" aria-hidden="true" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                Techno Vision
              </h1>
            </div>

            {/* Tagline */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                Revolutionary Smart Glasses
                <br />
                <span className="text-primary-600 dark:text-primary-400">
                  for Enhanced Independence
                </span>
              </h2>
              
              <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Empowering blind and low-vision users with AI-powered technology for person recognition, 
                movement detection, obstacle identification, and location tracking.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button 
                size="lg"
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                asChild
                data-testid="button-sign-in-landing"
              >
                <a href="/api/login">
                  {t('navigation.signin')} & Start Shopping
                </a>
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-primary-500 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300"
                data-testid="button-learn-more-landing"
              >
                Learn More
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-12 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-500" aria-hidden="true" />
                <span>WCAG 2.2 AA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-5 h-5 text-yellow-500 text-center">⭐</span>
                <span>4.9/5 Customer Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-5 h-5 text-blue-500 text-center">🛡️</span>
                <span>2-Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Why Choose Techno Vision?
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our smart glasses are designed with accessibility and user experience at the forefront
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="text-center p-6 hover:shadow-lg transition-shadow bg-gray-50 dark:bg-gray-800 border-0"
              >
                <CardContent className="p-0 space-y-4">
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl flex items-center justify-center mx-auto">
                    <feature.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Experience Independence?
            </h3>
            <p className="text-xl text-primary-100">
              Join thousands of users who have transformed their daily lives with Techno Vision
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                asChild
                data-testid="button-get-started-cta"
              >
                <a href="/api/login">
                  Get Started Today
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300"
                data-testid="button-contact-cta"
              >
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
