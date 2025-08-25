import React from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface CartItemData {
  id: string;
  productId: string;
  quantity: number;
  price: string;
  product?: {
    nameEn: string;
    nameAr: string;
    imageUrl?: string;
    slug: string;
  };
}

interface CartItemProps {
  item: CartItemData;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { t, language } = useI18n();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateQuantityMutation = useMutation({
    mutationFn: async (newQuantity: number) => {
      await apiRequest('PATCH', `/api/cart/items/${item.id}`, {
        quantity: newQuantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
    onError: (error) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async () => {
      await apiRequest('DELETE', `/api/cart/items/${item.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: t('common.success'),
        description: t('cart.remove') + ' ' + productName,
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

  const productName = item.product 
    ? (language === 'ar' ? item.product.nameAr : item.product.nameEn)
    : 'Product';

  const itemTotal = parseFloat(item.price) * item.quantity;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantityMutation.mutate(newQuantity);
  };

  const handleRemove = () => {
    removeItemMutation.mutate();
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      {/* Product Image */}
      <div className="w-20 h-20 flex-shrink-0">
        {item.product?.imageUrl ? (
          <img
            src={item.product.imageUrl}
            alt={productName}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl" role="img" aria-label="Product">📦</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0 space-y-2">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
          {productName}
        </h3>
        
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {formatCurrency(parseFloat(item.price), language)} {t('common.each')}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1 || updateQuantityMutation.isPending}
            className="w-8 h-8 p-0 rounded-full"
            aria-label={`${t('common.decrease')} ${t('cart.quantity')}`}
            data-testid="button-decrease-quantity"
          >
            <Minus className="w-3 h-3" />
          </Button>
          
          <span 
            className="mx-3 text-sm font-medium text-gray-900 dark:text-white min-w-[2rem] text-center"
            data-testid="text-quantity"
          >
            {item.quantity}
          </span>
          
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={updateQuantityMutation.isPending}
            className="w-8 h-8 p-0 rounded-full"
            aria-label={`${t('common.increase')} ${t('cart.quantity')}`}
            data-testid="button-increase-quantity"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="text-right space-y-2">
        <p className="text-sm font-medium text-gray-900 dark:text-white">
          {formatCurrency(itemTotal, language)}
        </p>
        
        <Button
          size="sm"
          variant="ghost"
          onClick={handleRemove}
          disabled={removeItemMutation.isPending}
          className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 p-1"
          aria-label={`${t('cart.remove')} ${productName}`}
          data-testid="button-remove-item"
        >
          {removeItemMutation.isPending ? (
            <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
