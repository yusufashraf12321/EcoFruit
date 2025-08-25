import React, { useState } from 'react';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductShowcase from '@/components/ProductShowcase';
import Store from '@/components/Store';
import Support from '@/components/Support';
import Testimonials from '@/components/Testimonials';
import Cart from '@/components/Cart';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { Play, Phone, MessageCircle, Mail } from 'lucide-react';

const Home: React.FC = () => {
  const { t } = useI18n();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      {/* Main Content */}
      <div className="space-y-0">
        <Hero />
        <Features />
        <ProductShowcase />
        <Store />
        <Support />
        <Testimonials />
        
        {/* Call to Action Section */}
        <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500" role="region" aria-labelledby="cta-heading">
          <div className="container mx-auto px-4 text-center">
            <h2 id="cta-heading" className="text-3xl lg:text-5xl font-bold text-white mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('cta.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg"
                className="bg-white text-primary-500 hover:bg-gray-100 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                data-testid="button-order-now-cta"
              >
                {t('cta.primary')}
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-500 font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300"
                data-testid="button-schedule-demo-cta"
              >
                <Play className="w-5 h-5 mr-2" aria-hidden="true" />
                {t('cta.secondary')}
              </Button>
            </div>

            {/* Contact Information */}
            <div className="flex flex-wrap justify-center gap-8 text-blue-100">
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>{t('cta.contact.phone')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{t('cta.contact.whatsapp')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span>{t('cta.contact.email')}</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Home;
