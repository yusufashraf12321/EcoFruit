import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { Heart, Eye, Star, Check } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@shared/schema';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { t, language } = useI18n();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest('POST', '/api/cart/items', {
        productId: product.id,
        quantity: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: t('common.success'),
        description: `${product.nameEn} ${t('cart.add_to_cart')}`,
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

  const productName = language === 'ar' ? product.nameAr : product.nameEn;
  const productDescription = language === 'ar' ? product.shortDescriptionAr : product.shortDescriptionEn;
  const features = product.features ? (language === 'ar' ? product.features.ar : product.features.en) : [];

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
    <Card className={`group bg-white dark:bg-gray-800 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${className}`}>
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          {/* Product Image */}
          <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 flex items-center justify-center">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={productName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="text-center space-y-2">
                <span className="text-4xl" role="img" aria-label="Smart glasses">👓</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">{productName}</p>
              </div>
            )}
          </div>

          {/* Product Badges */}
          {product.isFeatured && (
            <Badge 
              className="absolute top-4 left-4 bg-primary-600 text-white"
              data-testid="badge-featured"
            >
              {t('products.pro.badge')}
            </Badge>
          )}

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity space-y-2">
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 rounded-full p-0 shadow-lg"
              aria-label="Add to wishlist"
              data-testid="button-add-wishlist"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 rounded-full p-0 shadow-lg"
              aria-label="Quick view"
              data-testid="button-quick-view"
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Product Header */}
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white line-clamp-2">
              {productName}
            </h3>
            
            {product.rating && (
              <div className="flex items-center space-x-1" aria-label={`Rating: ${product.rating} out of 5 stars`}>
                <div className="flex space-x-1">
                  {renderStars(parseFloat(product.rating))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                  {product.rating}
                </span>
              </div>
            )}
          </div>

          {/* Product Description */}
          {productDescription && (
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
              {productDescription}
            </p>
          )}

          {/* Features List */}
          {features.length > 0 && (
            <ul className="space-y-2" role="list">
              {features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Check className="w-4 h-4 text-secondary-500 mr-2 flex-shrink-0" aria-hidden="true" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Price and Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(parseFloat(product.price), language)}
                </span>
                {product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price) && (
                  <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                    {formatCurrency(parseFloat(product.originalPrice), language)}
                  </span>
                )}
              </div>
              
              {product.stockQuantity !== undefined && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {product.stockQuantity > 0 
                    ? `${product.stockQuantity} in stock`
                    : 'Out of stock'
                  }
                </p>
              )}
            </div>

            <Button
              onClick={() => addToCartMutation.mutate()}
              disabled={addToCartMutation.isPending || (product.stockQuantity !== undefined && product.stockQuantity <= 0)}
              className="bg-primary-600 hover:bg-primary-700 text-white"
              data-testid="button-add-to-cart"
            >
              {addToCartMutation.isPending ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                t('cart.add_to_cart')
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
