import React, { useEffect } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
    [key: string]: any;
  }
}

const GoogleAnalytics = () => {
  useEffect(() => {
    const initializeAnalytics = () => {
      const consent = localStorage.getItem('botond-cookie-consent');
      if (!consent) {
        // No consent given - disable analytics
        if (window.gtag) {
          window.gtag('consent', 'update', {
            'analytics_storage': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied'
          });
        }
        return;
      }

      const consentData = JSON.parse(consent);
      if (!consentData.analytics) {
        // Disable Google Analytics if consent withdrawn
        if (window.gtag) {
          window.gtag('consent', 'update', {
            'analytics_storage': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied'
          });
        }
        return;
      }

      // Load Google Analytics only if user consented
      const GA_MEASUREMENT_ID = 'G-GBC7MVS00G';

      // Check if already loaded
      if (window.gtag) {
        window.gtag('consent', 'update', {
          'analytics_storage': 'granted',
          'ad_storage': 'denied',
          'ad_user_data': 'denied', 
          'ad_personalization': 'denied'
        });
        return;
      }

      // Create gtag script
      const script1 = document.createElement('script');
      script1.async = true;
      script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script1);

      // Initialize dataLayer and gtag
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };

      // Configure Google Analytics
      window.gtag('js', new Date());
      window.gtag('consent', 'default', {
        'analytics_storage': 'granted',
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied'
      });
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_title: document.title,
        page_location: window.location.href,
        anonymize_ip: true,
        allow_google_signals: false
      });

      // Track page view
      window.gtag('event', 'page_view', {
        page_title: 'Botond Fitness - Mosonmagyaróvár Edzőterem',
        page_location: window.location.href,
        send_to: GA_MEASUREMENT_ID
      });

      console.log('Google Analytics loaded with user consent');
    };

    // Initialize on mount
    initializeAnalytics();

    // Listen for storage changes (when user changes cookie settings)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'botond-cookie-consent') {
        console.log('Cookie consent changed, updating analytics...');
        initializeAnalytics();
      }
    };

    // Listen for custom events (when settings change in same tab)
    const handleConsentChange = () => {
      console.log('Cookie consent changed in same tab, updating analytics...');
      initializeAnalytics();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cookieConsentChanged', handleConsentChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cookieConsentChanged', handleConsentChange);
    };
  }, []);

  return null; // This component doesn't render anything
};

export default GoogleAnalytics;