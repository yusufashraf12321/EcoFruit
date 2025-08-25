import React, { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/hooks/useI18n';
import { useQuery } from '@tanstack/react-query';
import { 
  Menu, 
  ShoppingCart, 
  User, 
  Glasses,
  LogOut,
  Settings
} from 'lucide-react';

const Header: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { t } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fetch cart data
  const { data: cartData } = useQuery({
    queryKey: ['/api/cart'],
    enabled: true,
  });

  const cartItemCount = cartData?.items?.length || 0;

  const navigationItems = [
    { href: '/products', label: t('navigation.products') },
    { href: '/features', label: t('navigation.features') },
    { href: '/store', label: t('navigation.store') },
    { href: '/support', label: t('navigation.support') },
    { href: '/training', label: t('navigation.training') },
  ];

  const NavLinks = ({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) => (
    <>
      {navigationItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className={`
            ${mobile 
              ? 'block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md' 
              : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium'
            } 
            transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
          `}
          data-testid={`link-${item.href.substring(1)}`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50" role="banner">
      <nav className="container mx-auto px-4 py-4" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-md p-1"
            aria-label={t('navigation.home')}
            data-testid="link-home"
          >
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <Glasses className="text-white h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Techno Vision
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <Button
              variant="ghost"
              size="sm"
              className="relative p-2"
              aria-label={`${t('cart.title')} - ${cartItemCount} ${t('cart.items')}`}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {cartItemCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  aria-label={`${cartItemCount} items in cart`}
                  data-testid="text-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <span className="hidden sm:block text-sm text-gray-700 dark:text-gray-300">
                  {user?.firstName || user?.email}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2"
                  aria-label={t('navigation.account')}
                  data-testid="button-account"
                >
                  <User className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                size="sm"
                asChild
                data-testid="button-signin"
              >
                <a href="/api/login">
                  {t('navigation.signin')}
                </a>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden p-2"
                  aria-label={`${t('common.menu')} - ${isMobileMenuOpen ? t('common.close') : t('common.open')}`}
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-6" role="menu">
                  <NavLinks mobile onClose={() => setIsMobileMenuOpen(false)} />
                  
                  {/* Mobile User Actions */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                    {isAuthenticated ? (
                      <div className="space-y-2">
                        <Link
                          href="/account"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
                          data-testid="link-account-mobile"
                        >
                          <User className="h-5 w-5 mr-3" aria-hidden="true" />
                          {t('navigation.account')}
                        </Link>
                        {user?.role === 'admin' && (
                          <Link
                            href="/admin"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
                            data-testid="link-admin-mobile"
                          >
                            <Settings className="h-5 w-5 mr-3" aria-hidden="true" />
                            {t('navigation.admin')}
                          </Link>
                        )}
                        <a
                          href="/api/logout"
                          className="flex items-center px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
                          data-testid="link-logout-mobile"
                        >
                          <LogOut className="h-5 w-5 mr-3" aria-hidden="true" />
                          {t('navigation.logout')}
                        </a>
                      </div>
                    ) : (
                      <a
                        href="/api/login"
                        className="flex items-center justify-center px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
                        data-testid="link-signin-mobile"
                      >
                        {t('navigation.signin')}
                      </a>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
