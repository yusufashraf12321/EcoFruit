import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { ShoppingCart, Star } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

const Store: React.FC = () => {
  const { t, language } = useI18n();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async (productData: { name: string; price: number }) => {
      // This would be a real product ID in production
      await apiRequest('POST', '/api/cart/items', {
        productId: `accessory-${productData.name.toLowerCase().replace(/\s+/g, '-')}`,
        quantity: 1,
      });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: t('common.success'),
        description: `${variables.name} added to cart`,
      });
    },
    onError: (error) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const accessories = [
    {
      id: 'earpiece',
      nameEn: 'Premium Earpiece',
      nameAr: 'سماعة أذن مميزة',
      descriptionEn: 'Crystal clear audio with noise cancellation',
      descriptionAr: 'صوت نقي مع إلغاء الضوضاء',
      price: 2500,
      rating: 4.8,
      image: '🎧'
    },
    {
      id: 'charging-dock',
      nameEn: 'Charging Dock',
      nameAr: 'محطة شحن',
      descriptionEn: 'Wireless charging with LED indicators',
      descriptionAr: 'شحن لاسلكي مع مؤشرات LED',
      price: 1500,
      rating: 4.5,
      image: '🔌'
    },
    {
      id: 'carrying-case',
      nameEn: 'Protective Case',
      nameAr: 'حقيبة واقية',
      descriptionEn: 'Hard shell case with custom foam insert',
      descriptionAr: 'حقيبة صلبة مع حشوة مخصصة',
      price: 800,
      rating: 4.7,
      image: '💼'
    },
    {
      id: 'extended-warranty',
      nameEn: 'Extended Warranty',
      nameAr: 'ضمان ممتد',
      descriptionEn: 'Additional 2 years of coverage',
      descriptionAr: 'تغطية إضافية لمدة سنتين',
      price: 3000,
      rating: 4.9,
      image: '🛡️'
    }
  ];

  // Mock cart data for demonstration
  const [cartItems] = useState([
    { nameEn: 'Techno Vision Pro', nameAr: 'تكنو فيجن احترافي', price: 25000 },
    { nameEn: 'Premium Earpiece', nameAr: 'سماعة أذن مميزة', price: 2500 },
    { nameEn: 'Charging Dock', nameAr: 'محطة شحن', price: 1500 },
  ]);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleAddToCart = (accessory: typeof accessories[0]) => {
    const productName = language === 'ar' ? accessory.nameAr : accessory.nameEn;
    addToCartMutation.mutate({ name: productName, price: accessory.price });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <section 
      id="store" 
      className="py-20 bg-white dark:bg-gray-900" 
      role="region" 
      aria-labelledby="store-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 
            id="store-heading" 
            className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            Complete Your Setup
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Essential accessories and add-ons to enhance your Techno Vision experience.
          </p>
        </div>

        {/* Accessories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {accessories.map((accessory) => {
            const name = language === 'ar' ? accessory.nameAr : accessory.nameEn;
            const description = language === 'ar' ? accessory.descriptionAr : accessory.descriptionEn;

            return (
              <Card 
                key={accessory.id}
                className="bg-gray-50 dark:bg-gray-800 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-6 space-y-4">
                  {/* Product Image */}
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-3xl" role="img" aria-hidden="true">
                        {accessory.image}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 dark:text-white text-center">
                      {name}
                    </h3>
                    
                    <div className="flex items-center justify-center space-x-1">
                      {renderStars(accessory.rating)}
                      <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                        {accessory.rating}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                      {description}
                    </p>
                  </div>

                  {/* Price and Add to Cart */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-xl font-bold text-primary-500">
                      {formatCurrency(accessory.price, language)}
                    </span>
                    
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(accessory)}
                      disabled={addToCartMutation.isPending}
                      className="bg-primary-500 hover:bg-primary-600 text-white"
                      aria-label={`Add ${name} to cart`}
                      data-testid={`button-add-${accessory.id}`}
                    >
                      {addToCartMutation.isPending ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ShoppingCart className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Shopping Cart Preview */}
        <div className="max-w-md mx-auto">
          <Card className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border-2 border-primary-200 dark:border-primary-800">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 mr-2" aria-hidden="true" />
                {t('cart.title')}
              </h3>
              
              <div className="space-y-4">
                {cartItems.map((item, index) => {
                  const itemName = language === 'ar' ? item.nameAr : item.nameEn;
                  return (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600 last:border-b-0">
                      <span className="text-gray-700 dark:text-gray-300">{itemName}</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(item.price, language)}
                      </span>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex justify-between items-center text-xl font-bold text-gray-900 dark:text-white pt-4 border-t border-gray-300 dark:border-gray-600">
                <span>{t('cart.total')}:</span>
                <span>{formatCurrency(cartTotal, language)}</span>
              </div>
              
              <Button 
                className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                data-testid="button-proceed-checkout"
              >
                {t('cart.checkout')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Store;
