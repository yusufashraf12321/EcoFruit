import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { Check } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  const { t, language } = useI18n();
  const [selectedTab, setSelectedTab] = useState('all');

  const products = [
    {
      id: 'basic',
      name: t('products.basic.name'),
      price: 15000,
      description: t('products.basic.description'),
      features: t('products.basic.features'),
      cta: t('products.basic.cta'),
      popular: false,
      image: '🤓'
    },
    {
      id: 'pro',
      name: t('products.pro.name'),
      price: 25000,
      description: t('products.pro.description'),
      features: t('products.pro.features'),
      cta: t('products.pro.cta'),
      popular: true,
      badge: t('products.pro.badge'),
      image: '👓'
    },
    {
      id: 'education',
      name: t('products.education.name'),
      price: 35000,
      description: t('products.education.description'),
      features: t('products.education.features'),
      cta: t('products.education.cta'),
      popular: false,
      image: '🎓'
    }
  ];

  const tabs = [
    { id: 'all', label: t('common.all'), count: products.length },
    { id: 'glasses', label: 'Glasses', count: products.length },
    { id: 'accessories', label: 'Accessories', count: 0 },
    { id: 'training', label: t('navigation.training'), count: 0 }
  ];

  return (
    <section 
      id="products" 
      className="py-20 bg-gray-50 dark:bg-gray-800" 
      role="region" 
      aria-labelledby="products-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 
            id="products-heading" 
            className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            {t('products.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Product Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div 
            className="bg-white dark:bg-gray-700 rounded-2xl p-2 shadow-lg border border-gray-200 dark:border-gray-600" 
            role="tablist" 
            aria-label="Product categories"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                  selectedTab === tab.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
                role="tab"
                aria-selected={selectedTab === tab.id}
                aria-controls={`${tab.id}-products`}
                data-testid={`tab-${tab.id}`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {tab.count}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div 
          id={`${selectedTab}-products`}
          className="grid md:grid-cols-3 gap-8" 
          role="tabpanel" 
          aria-labelledby={`tab-${selectedTab}`}
        >
          {products.map((product) => (
            <Card 
              key={product.id}
              className={`bg-white dark:bg-gray-900 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                product.popular 
                  ? 'border-2 border-primary-500 relative scale-105' 
                  : 'border border-gray-200 dark:border-gray-700'
              }`}
            >
              {product.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    {product.badge}
                  </Badge>
                </div>
              )}

              <CardContent className="p-8 space-y-6">
                {/* Product Image */}
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-4xl" role="img" aria-hidden="true">
                      {product.image}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {product.name}
                  </h3>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary-500">
                      {formatCurrency(product.price, language)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3" role="list">
                  {Array.isArray(product.features) && product.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={`w-full py-3 font-semibold text-lg rounded-xl transition-all duration-300 ${
                    product.popular
                      ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900'
                  }`}
                  variant={product.popular ? 'default' : 'outline'}
                  data-testid={`button-choose-${product.id}`}
                >
                  {product.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Products */}
        <div className="text-center mt-12">
          <Button 
            variant="outline"
            size="lg"
            className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            data-testid="button-view-all-products"
          >
            View All Products
            <span className="ml-2" aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
