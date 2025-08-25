import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/Layout";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import ProductDetail from "@/pages/ProductDetail";
import Checkout from "@/pages/Checkout";
import Account from "@/pages/Account";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

function Router() {
  const { user, isLoading, isAuthenticated } = useAuth();

  // Set initial document language and direction
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    const direction = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', savedLanguage);
    document.documentElement.setAttribute('dir', direction);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-gray-600 dark:text-gray-400">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Switch>
        {/* Public Routes */}
        <Route path="/" component={isAuthenticated ? Home : Landing} />
        
        {/* Product Routes */}
        <Route path="/products/:id" component={ProductDetail} />
        <Route path="/store" component={Home} />
        <Route path="/features" component={Home} />
        <Route path="/support" component={Home} />
        <Route path="/training" component={Home} />
        
        {/* Protected Routes */}
        {isAuthenticated && (
          <>
            <Route path="/checkout" component={Checkout} />
            <Route path="/account" component={Account} />
            <Route path="/account/:section" component={Account} />
            
            {/* Admin Routes */}
            {user?.role === 'admin' && (
              <>
                <Route path="/admin" component={Admin} />
                <Route path="/admin/:section" component={Admin} />
              </>
            )}
          </>
        )}
        
        {/* Fallback to 404 */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
