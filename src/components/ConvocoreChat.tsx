import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    VG_CONFIG: any;
    VG_SCRIPT: any;
  }
}

const ConvocoreChat = () => {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      const consent = localStorage.getItem('botond-cookie-consent');
      if (!consent) {
        // No consent given - disable chatbot
        setIsEnabled(false);
        disableConvocore();
        return;
      }

      const consentData = JSON.parse(consent);
      const shouldEnable = consentData.marketing;
      
      if (shouldEnable && !isEnabled) {
        // Enable Convocore
        setIsEnabled(true);
        initializeConvocore();
      } else if (!shouldEnable && isEnabled) {
        // Disable Convocore
        setIsEnabled(false);
        disableConvocore();
      }
    };

    const initializeConvocore = () => {
      // Only initialize if not already done
      if (window.VG_SCRIPT) return;

      window.VG_CONFIG = {
        ID: "iorw7bah298k7b7e",
        region: 'eu',
        render: 'bottom-right',
        stylesheets: [
          "https://vg-bunny-cdn.b-cdn.net/vg_live_build/styles.css"
        ]
      };

      const script = document.createElement("script");
      script.src = "https://vg-bunny-cdn.b-cdn.net/vg_live_build/vg_bundle.js";
      script.defer = true;
      document.body.appendChild(script);
      window.VG_SCRIPT = script;

      console.log('Convocore chat enabled with user consent');
    };

    const disableConvocore = () => {
      // Remove Convocore elements
      const overlay = document.getElementById('VG_OVERLAY_CONTAINER');
      if (overlay) {
        overlay.innerHTML = '';
      }

      // Remove script
      if (window.VG_SCRIPT) {
        document.body.removeChild(window.VG_SCRIPT);
        window.VG_SCRIPT = null;
      }

      // Clear config
      window.VG_CONFIG = null;

      console.log('Convocore chat disabled');
    };

    // Check on mount
    checkConsent();

    // Listen for consent changes
    const handleConsentChange = () => {
      console.log('Consent changed, updating Convocore...');
      checkConsent();
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'botond-cookie-consent') {
        checkConsent();
      }
    };

    window.addEventListener('cookieConsentChanged', handleConsentChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('cookieConsentChanged', handleConsentChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [isEnabled]);

  return null; // This component doesn't render anything
};

export default ConvocoreChat;