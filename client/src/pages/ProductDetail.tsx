import React, { useState } from 'react';
import { useParams } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { 
  Star, 
  Heart, 
  Share2, 
  Shield, 
  Truck, 
  RotateCcw,
  Check,
  Plus,
  Minus,
  ShoppingCart,
  Zap,
  Users,
  MapPin
} from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useI18n();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['/api/products', id],
    enabled: !!id,
  });

  const { data: reviews } = useQuery({
    queryKey: ['/api/products', id, 'reviews'],
    enabled: !!id,
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest('POST', '/api/cart/items', {
        productId: id,
        quantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: t('common.success'),
        description: t('cart.add_to_cart'),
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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The product you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  const productName = language === 'ar' ? product.nameAr : product.nameEn;
  const productDescription = language === 'ar' ? product.descriptionAr : product.descriptionEn;
  const shortDescription = language === 'ar' ? product.shortDescriptionAr : product.shortDescriptionEn;
  const features = product.features ? (language === 'ar' ? product.features.ar : product.features.en) : [];
  const specifications = product.specifications ? (language === 'ar' ? product.specifications.ar : product.specifications.en) : {};

  const images = product.images || [product.imageUrl].filter(Boolean);

  const coreFeatures = [
    {
      icon: Users,
      title: t('features.person_recognition.title'),
      description: t('features.person_recognition.description'),
    },
    {
      icon: Zap,
      title: t('features.movement_detection.title'),
      description: t('features.movement_detection.description'),
    },
    {
      icon: Shield,
      title: t('features.obstacle_detection.title'),
      description: t('features.obstacle_detection.description'),
    },
    {
      icon: MapPin,
      title: t('features.location_tracking.title'),
      description: t('features.location_tracking.description'),
    }
  ];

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
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-8" aria-label="Breadcrumb">
        <a href="/" className="hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded">
          {t('navigation.home')}
        </a>
        <span>/</span>
        <a href="/products" className="hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded">
          {t('navigation.products')}
        </a>
        <span>/</span>
        <span className="text-gray-900 dark:text-white">{productName}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-2xl overflow-hidden">
            {images.length > 0 ? (
              <img
                src={images[selectedImage] || images[0]}
                alt={productName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <span className="text-4xl" role="img" aria-label="Smart glasses">👓</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {productName}
                  </h3>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail Images */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index 
                      ? 'border-primary-500' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                  data-testid={`thumbnail-${index}`}
                >
                  <img
                    src={image}
                    alt={`${productName} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          {/* Product Header */}
          <div>
            {product.isFeatured && (
              <Badge className="mb-3 bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400">
                {t('products.pro.badge')}
              </Badge>
            )}
            
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {productName}
            </h1>
            
            {product.rating && (
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex space-x-1">
                  {renderStars(parseFloat(product.rating))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {product.rating} ({product.reviewCount || 0} reviews)
                </span>
              </div>
            )}

            {shortDescription && (
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {shortDescription}
              </p>
            )}
          </div>

          {/* Pricing */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(parseFloat(product.price), language)}
              </span>
              {product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price) && (
                <span className="text-xl text-gray-500 dark:text-gray-400 line-through">
                  {formatCurrency(parseFloat(product.originalPrice), language)}
                </span>
              )}
            </div>
            
            {product.stockQuantity !== undefined && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {product.stockQuantity > 0 
                  ? `${product.stockQuantity} in stock`
                  : 'Out of stock'
                }
              </p>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('cart.quantity')}:
              </span>
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="px-3 py-2"
                  aria-label="Decrease quantity"
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="px-4 py-2 text-center min-w-[3rem]" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2"
                  aria-label="Increase quantity"
                  data-testid="button-increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button
                size="lg"
                onClick={() => addToCartMutation.mutate()}
                disabled={addToCartMutation.isPending || (product.stockQuantity !== undefined && product.stockQuantity <= 0)}
                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold"
                data-testid="button-add-to-cart"
              >
                {addToCartMutation.isPending ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {t('cart.add_to_cart')}
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                aria-label="Add to wishlist"
                data-testid="button-add-wishlist"
              >
                <Heart className="w-5 h-5" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                aria-label="Share product"
                data-testid="button-share"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <Truck className="w-6 h-6 text-green-500 mx-auto mb-2" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Free Shipping</span>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{product.warranty}mo Warranty</span>
            </div>
            <div className="text-center">
              <RotateCcw className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <span className="text-sm text-gray-600 dark:text-gray-400">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews?.total || 0})</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <div className="prose dark:prose-invert max-w-none">
                  {productDescription ? (
                    <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {productDescription.split('\n').map((paragraph, index) => (
                        <p key={index} className="mb-4">{paragraph}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400">
                      No description available.
                    </p>
                  )}
                </div>

                {/* Core Features */}
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                    Core Technologies
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {coreFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {feature.title}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-8">
            <Card>
              <CardContent className="p-8">
                {features.length > 0 ? (
                  <div className="grid gap-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400">
                    No features listed.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specifications" className="mt-8">
            <Card>
              <CardContent className="p-8">
                {Object.keys(specifications).length > 0 ? (
                  <div className="grid gap-4">
                    {Object.entries(specifications).map(([key, value], index) => (
                      <div key={index} className="flex justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <span className="font-medium text-gray-900 dark:text-white">{key}</span>
                        <span className="text-gray-600 dark:text-gray-400">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400">
                    No specifications available.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card>
              <CardContent className="p-8">
                {reviews?.reviews?.length > 0 ? (
                  <div className="space-y-6">
                    {reviews.reviews.map((review: any) => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex space-x-1">
                            {renderStars(review.rating)}
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {review.title && (
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            {review.title}
                          </h4>
                        )}
                        <p className="text-gray-700 dark:text-gray-300">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      No reviews yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Be the first to review this product
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProductDetail;
