import React from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { ShoppingCart, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import CartItem from './CartItem';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { t, language } = useI18n();

  const { data: cartData, isLoading } = useQuery({
    queryKey: ['/api/cart'],
    enabled: isOpen,
  });

  const items = cartData?.items || [];
  const total = cartData?.total || 0;
  const itemCount = items.length;

  const subtotal = items.reduce((sum: number, item: any) => {
    return sum + (parseFloat(item.price) * item.quantity);
  }, 0);

  const taxAmount = subtotal * 0.14; // 14% VAT in Egypt
  const shippingAmount = subtotal >= 20000 ? 0 : 50; // Free shipping over EGP 20,000

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent 
        side="right" 
        className="w-full sm:w-96 flex flex-col h-full"
        aria-labelledby="cart-title"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5" aria-hidden="true" />
            <SheetTitle id="cart-title" className="text-lg font-semibold">
              {t('cart.title')}
              {itemCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {itemCount}
                </Badge>
              )}
            </SheetTitle>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label={t('common.close')}
            data-testid="button-close-cart"
            className="p-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto py-4" aria-live="polite" aria-atomic="false">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-gray-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  {t('cart.empty')}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Add some products to get started
                </p>
              </div>
              <Button onClick={onClose} data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item: any) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer - Order Summary */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-4">
            {/* Order Summary */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t('cart.subtotal')}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatCurrency(subtotal, language)}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t('cart.tax')}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatCurrency(taxAmount, language)}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t('cart.shipping')}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {shippingAmount === 0 ? (
                    <span className="text-green-600 font-semibold">Free</span>
                  ) : (
                    formatCurrency(shippingAmount, language)
                  )}
                </span>
              </div>
              
              <Separator />
              
              <div className="flex justify-between text-base font-semibold">
                <span className="text-gray-900 dark:text-white">{t('cart.total')}</span>
                <span className="text-gray-900 dark:text-white">
                  {formatCurrency(subtotal + taxAmount + shippingAmount, language)}
                </span>
              </div>
            </div>

            {/* Free Shipping Notice */}
            {subtotal < 20000 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {t('cart.free_shipping')}
                </p>
              </div>
            )}

            {/* Checkout Button */}
            <Button 
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              data-testid="button-checkout"
            >
              {t('cart.checkout')}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
