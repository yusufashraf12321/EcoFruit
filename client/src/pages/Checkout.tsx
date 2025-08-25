import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useI18n } from '@/hooks/useI18n';
import { formatCurrency } from '@/lib/i18n';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { isUnauthorizedError } from '@/lib/authUtils';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  Check, 
  Lock,
  Smartphone,
  Banknote
} from 'lucide-react';

const checkoutSchema = z.object({
  // Shipping Address
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  address1: z.string().min(1, 'Address is required'),
  address2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().default('EG'),
  
  // Payment
  paymentMethod: z.enum(['card', 'vodafone_cash', 'cod']),
  
  // Billing same as shipping
  billingSameAsShipping: z.boolean().default(true),
  
  // Order notes
  notes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const Checkout: React.FC = () => {
  const { t, language } = useI18n();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to sign in to proceed with checkout.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, toast]);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'EG',
      paymentMethod: 'card',
      billingSameAsShipping: true,
      notes: '',
    },
  });

  const { data: cartData, isLoading: cartLoading } = useQuery({
    queryKey: ['/api/cart'],
    enabled: isAuthenticated,
  });

  const { data: addresses } = useQuery({
    queryKey: ['/api/addresses'],
    enabled: isAuthenticated,
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('POST', '/api/orders', orderData);
      return response.json();
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      
      toast({
        title: t('common.success'),
        description: `Order #${order.orderNumber} created successfully!`,
      });
      
      // Redirect to order confirmation
      window.location.href = `/account/orders/${order.id}`;
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Your session has expired. Please sign in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  if (cartLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  const cartItems = cartData?.items || [];
  const subtotal = cartItems.reduce((sum: number, item: any) => sum + (parseFloat(item.price) * item.quantity), 0);
  const taxAmount = subtotal * 0.14; // 14% VAT in Egypt
  const shippingAmount = subtotal >= 20000 ? 0 : 50;
  const total = subtotal + taxAmount + shippingAmount;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Your cart is empty
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Add some products to proceed with checkout
        </p>
        <Button asChild>
          <a href="/products">Continue Shopping</a>
        </Button>
      </div>
    );
  }

  const onSubmit = (data: CheckoutFormData) => {
    if (step === 'shipping') {
      setStep('payment');
      return;
    }
    
    if (step === 'payment') {
      setStep('review');
      return;
    }
    
    // Final submission
    const orderData = {
      subtotal: subtotal.toString(),
      taxAmount: taxAmount.toString(),
      shippingAmount: shippingAmount.toString(),
      total: total.toString(),
      currency: 'EGP',
      paymentMethod: data.paymentMethod,
      shippingAddress: {
        firstName: data.firstName,
        lastName: data.lastName,
        address1: data.address1,
        address2: data.address2,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        phone: data.phone,
      },
      billingAddress: data.billingSameAsShipping ? {
        firstName: data.firstName,
        lastName: data.lastName,
        address1: data.address1,
        address2: data.address2,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        phone: data.phone,
      } : {
        // Would collect separate billing address if needed
        firstName: data.firstName,
        lastName: data.lastName,
        address1: data.address1,
        address2: data.address2,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        phone: data.phone,
      },
      notes: data.notes,
    };
    
    createOrderMutation.mutate(orderData);
  };

  const steps = [
    { id: 'shipping', name: 'Shipping', icon: MapPin },
    { id: 'payment', name: 'Payment', icon: CreditCard },
    { id: 'review', name: 'Review', icon: Check },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === step);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-8">
          {steps.map((stepItem, index) => (
            <div key={stepItem.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                index <= currentStepIndex
                  ? 'border-primary-500 bg-primary-500 text-white'
                  : 'border-gray-300 text-gray-400'
              }`}>
                {index < currentStepIndex ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <stepItem.icon className="w-5 h-5" />
                )}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                index <= currentStepIndex ? 'text-gray-900 dark:text-white' : 'text-gray-400'
              }`}>
                {stepItem.name}
              </span>
              {index < steps.length - 1 && (
                <div className={`ml-8 w-16 h-0.5 ${
                  index < currentStepIndex ? 'bg-primary-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Shipping Information */}
              {step === 'shipping' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5" />
                      <span>Shipping Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Saved Addresses */}
                    {addresses && addresses.length > 0 && (
                      <div>
                        <Label className="text-base font-medium">Saved Addresses</Label>
                        <div className="mt-2 space-y-2">
                          {addresses.map((address: any) => (
                            <div
                              key={address.id}
                              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary-500"
                              onClick={() => {
                                form.setValue('firstName', address.firstName);
                                form.setValue('lastName', address.lastName);
                                form.setValue('address1', address.address1);
                                form.setValue('address2', address.address2);
                                form.setValue('city', address.city);
                                form.setValue('state', address.state);
                                form.setValue('postalCode', address.postalCode);
                                form.setValue('phone', address.phone);
                              }}
                            >
                              <p className="font-medium">{address.firstName} {address.lastName}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {address.address1}, {address.city}, {address.state} {address.postalCode}
                              </p>
                            </div>
                          ))}
                        </div>
                        <Separator className="my-6" />
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-first-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-last-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-address1" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Apartment, suite, etc. (optional)</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-address2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-city" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-state" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="postalCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postal Code</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-postal-code" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button type="submit" className="w-full" data-testid="button-continue-payment">
                      Continue to Payment
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Payment Information */}
              {step === 'payment' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <CreditCard className="w-5 h-5" />
                      <span>Payment Method</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="space-y-4"
                            >
                              <div className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                <RadioGroupItem value="card" id="card" />
                                <div className="flex items-center space-x-3 flex-1">
                                  <CreditCard className="w-5 h-5 text-gray-600" />
                                  <div>
                                    <Label htmlFor="card" className="font-medium">Credit/Debit Card</Label>
                                    <p className="text-sm text-gray-500">Visa, Mastercard, American Express</p>
                                  </div>
                                </div>
                                <Lock className="w-4 h-4 text-green-500" />
                              </div>

                              <div className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                <RadioGroupItem value="vodafone_cash" id="vodafone_cash" />
                                <div className="flex items-center space-x-3 flex-1">
                                  <Smartphone className="w-5 h-5 text-red-500" />
                                  <div>
                                    <Label htmlFor="vodafone_cash" className="font-medium">Vodafone Cash</Label>
                                    <p className="text-sm text-gray-500">Pay with your Vodafone Cash wallet</p>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                <RadioGroupItem value="cod" id="cod" />
                                <div className="flex items-center space-x-3 flex-1">
                                  <Banknote className="w-5 h-5 text-green-600" />
                                  <div>
                                    <Label htmlFor="cod" className="font-medium">Cash on Delivery</Label>
                                    <p className="text-sm text-gray-500">Pay when you receive your order</p>
                                  </div>
                                </div>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex space-x-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setStep('shipping')}
                        className="flex-1"
                        data-testid="button-back-shipping"
                      >
                        Back to Shipping
                      </Button>
                      <Button type="submit" className="flex-1" data-testid="button-continue-review">
                        Review Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Order Review */}
              {step === 'review' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Check className="w-5 h-5" />
                      <span>Review Your Order</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Order Summary */}
                    <div>
                      <h3 className="font-semibold mb-4">Order Summary</h3>
                      <div className="space-y-3">
                        {cartItems.map((item: any) => (
                          <div key={item.id} className="flex justify-between">
                            <span>{item.product?.nameEn || 'Product'} × {item.quantity}</span>
                            <span>{formatCurrency(parseFloat(item.price) * item.quantity, language)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Shipping Address */}
                    <div>
                      <h3 className="font-semibold mb-2">Shipping Address</h3>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <p>{form.getValues('firstName')} {form.getValues('lastName')}</p>
                        <p>{form.getValues('address1')}</p>
                        {form.getValues('address2') && <p>{form.getValues('address2')}</p>}
                        <p>{form.getValues('city')}, {form.getValues('state')} {form.getValues('postalCode')}</p>
                        <p>{form.getValues('phone')}</p>
                      </div>
                    </div>

                    <Separator />

                    {/* Payment Method */}
                    <div>
                      <h3 className="font-semibold mb-2">Payment Method</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                        {form.getValues('paymentMethod').replace('_', ' ')}
                      </p>
                    </div>

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Order Notes (optional)</FormLabel>
                          <FormControl>
                            <textarea
                              {...field}
                              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none"
                              rows={3}
                              placeholder="Special instructions for your order..."
                              data-testid="textarea-notes"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex space-x-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setStep('payment')}
                        className="flex-1"
                        data-testid="button-back-payment"
                      >
                        Back to Payment
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-1"
                        disabled={createOrderMutation.isPending}
                        data-testid="button-place-order"
                      >
                        {createOrderMutation.isPending ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          'Place Order'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </form>
          </Form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.map((item: any) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <span className="text-sm">📦</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {item.product?.nameEn || 'Product'}
                      </p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">
                      {formatCurrency(parseFloat(item.price) * item.quantity, language)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Price Breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal, language)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (14%)</span>
                  <span>{formatCurrency(taxAmount, language)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>
                    {shippingAmount === 0 ? (
                      <span className="text-green-600 font-medium">Free</span>
                    ) : (
                      formatCurrency(shippingAmount, language)
                    )}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(total, language)}</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center space-x-2 pt-4 text-sm text-gray-500">
                <Lock className="w-4 h-4" />
                <span>Secure checkout</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
