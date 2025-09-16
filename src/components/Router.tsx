import { useState, useEffect } from 'react';
import { LanguageProvider } from './LanguageContext';
import { SEOHead } from './SEOHead';

// Import all pages
import { HomePage } from './HomePage';
import { CheckoutPage } from './CheckoutPage';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';
import { TermsOfServicePage } from './TermsOfServicePage';
import { RefundPolicyPage } from './RefundPolicyPage';

export function Router() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    const handleNavigate = (event: CustomEvent) => {
      setCurrentPath(event.detail.path.split('?')[0]); // Remove query params for routing
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('navigate', handleNavigate as EventListener);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('navigate', handleNavigate as EventListener);
    };
  }, []);

  // Simple routing logic
  const renderPage = () => {
    switch (currentPath) {
      case '/checkout':
        return <CheckoutPage />;
      case '/privacy':
        return <PrivacyPolicyPage />;
      case '/terms':
        return <TermsOfServicePage />;
      case '/refund':
        return <RefundPolicyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <LanguageProvider>
      <SEOHead />
      <div className="min-h-screen">
        {renderPage()}
      </div>
    </LanguageProvider>
  );
}

// Helper function to navigate
export const navigate = (path: string) => {
  window.history.pushState({}, '', path);
  // Trigger a custom event that our router will listen to
  window.dispatchEvent(new CustomEvent('navigate', { detail: { path } }));
};