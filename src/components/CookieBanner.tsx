import React, { useState, useEffect } from 'react';
import { Cookie, X, Check, Settings } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import PrivacyPolicy from './PrivacyPolicy';

const CookieBanner = () => {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [cookieSettings, setCookieSettings] = useState({
    necessary: true,
    analytics: false,
    marketing: false
  });

  // Add reset function for testing
  const resetCookieConsent = () => {
    localStorage.removeItem('botond-cookie-consent');
    window.location.reload();
  };

  // Show reset button in development or when Alt+C is pressed
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'c') {
        resetCookieConsent();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);
  useEffect(() => {
    const consent = localStorage.getItem('botond-cookie-consent');
    if (!consent) {
      // Show banner after 2 seconds
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveSettings = (settings: typeof cookieSettings) => {
    localStorage.setItem('botond-cookie-consent', JSON.stringify({
      ...settings,
      timestamp: new Date().toISOString(),
      version: '1.0',
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1 év
    }));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('cookieConsentChanged', { 
      detail: settings
    }));
    
    setShowBanner(false);
  };

  const acceptAll = () => {
    saveSettings({
      necessary: true,
      analytics: true,
      marketing: true
    });
  };

  const acceptNecessary = () => {
    saveSettings({
      necessary: true,
      analytics: false,
      marketing: false
    });
  };

  const saveCustomSettings = () => {
    saveSettings(cookieSettings);
  };

  const closeBanner = () => {
    // When user closes banner without choosing, save "necessary only" settings
    saveSettings({
      necessary: true,
      analytics: false,
      marketing: false
    });
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" />
      
      {/* Cookie Banner */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
        <div className="w-full max-w-4xl bg-gradient-to-br from-gray-900/98 via-black/95 to-gray-800/98 backdrop-blur-xl border-2 border-yellow-400/40 rounded-2xl shadow-2xl shadow-yellow-400/10 max-h-[90vh] sm:max-h-[95vh] overflow-y-auto">
          <div className="p-4 sm:p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-yellow-400/30 to-yellow-500/20 p-2 sm:p-3 rounded-xl shadow-lg">
                  <Cookie className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-sm">
                  {t('cookieTitle')}
                </h3>
              </div>
              <button
                onClick={closeBanner}
                className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="mb-4 sm:mb-6">
              <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4 leading-relaxed">
                {t('cookieDescription')} <strong className="text-yellow-400">{t('cookieRequired')}</strong>
              </p>
              
              <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <p className="text-sm text-blue-300">
                  <strong>GDPR megfelelőség:</strong> Ez a weboldal az EU GDPR rendeletének megfelelően kezeli a sütiket. 
                  A szükséges sütik kivételével minden süti használatához az Ön beleegyezése szükséges.
                </p>
              </div>
              
              {showDetails && (
                <div className="bg-gradient-to-r from-black/60 to-gray-900/60 p-3 sm:p-5 rounded-xl border border-yellow-400/30 mb-3 sm:mb-4 backdrop-blur-sm">
                  <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-white font-semibold drop-shadow-sm text-sm sm:text-base">{t('necessaryCookies')}</span>
                        <p className="text-gray-400 text-xs sm:text-xs">{t('necessaryCookiesDesc')}</p>
                      </div>
                      <div className="bg-green-500/20 text-green-400 font-semibold px-2 sm:px-3 py-1 rounded-full text-xs border border-green-500/30 whitespace-nowrap">{t('always')}</div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-white font-semibold drop-shadow-sm text-sm sm:text-base">{t('analyticsCookies')}</span>
                        <p className="text-gray-400 text-xs sm:text-xs">{t('analyticsCookiesDesc')}</p>
                      </div>
                      <label className="flex items-center space-x-1 sm:space-x-2">
                        <input
                          type="checkbox"
                          checked={cookieSettings.analytics}
                          onChange={(e) => setCookieSettings(prev => ({ ...prev, analytics: e.target.checked }))}
                          className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 bg-black border-yellow-400/30 rounded focus:ring-yellow-400 focus:ring-2"
                        />
                        <span className="text-yellow-400 text-xs whitespace-nowrap">{cookieSettings.analytics ? t('enabled') : t('disabled')}</span>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-white font-semibold drop-shadow-sm text-sm sm:text-base">{t('marketingCookies')}</span>
                        <p className="text-gray-400 text-xs sm:text-xs">{t('marketingCookiesDesc')}</p>
                      </div>
                      <label className="flex items-center space-x-1 sm:space-x-2">
                        <input
                          type="checkbox"
                          checked={cookieSettings.marketing}
                          onChange={(e) => setCookieSettings(prev => ({ ...prev, marketing: e.target.checked }))}
                          className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 bg-black border-yellow-400/30 rounded focus:ring-yellow-400 focus:ring-2"
                        />
                        <span className="text-yellow-400 text-xs whitespace-nowrap">{cookieSettings.marketing ? t('enabled') : t('disabled')}</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 sm:gap-3">
              <button
                onClick={acceptAll}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-yellow-400/30 transform hover:scale-105 text-sm sm:text-base"
              >
                <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{t('acceptAll')}</span>
              </button>
              
              <button
                onClick={acceptNecessary}
                className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-gray-500 hover:to-gray-600 transition-all duration-200 border border-gray-500/30 hover:border-gray-400/50 text-sm sm:text-base"
              >
                {t('acceptNecessary')}
              </button>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                {showDetails && (
                  <button
                    onClick={saveCustomSettings}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-blue-400 hover:to-blue-500 transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{t('saveSettings')}</span>
                  </button>
                )}
                
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="text-yellow-400 hover:text-yellow-300 px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 hover:bg-yellow-400/10 border border-transparent hover:border-yellow-400/30 text-sm sm:text-base"
                >
                  <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>{showDetails ? t('hideDetails') : t('showDetails')}</span>
                </button>
              </div>
            </div>

            {/* Privacy Policy Link */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-yellow-400/30">
              <p className="text-xs text-gray-400 text-center leading-relaxed">
                {t('cookiePrivacyText')}{' '}
                <button 
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="text-yellow-400 hover:text-yellow-300 underline hover:no-underline transition-all duration-200"
                >
                  {t('privacyPolicy')}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Privacy Policy Modal */}
      <PrivacyPolicy 
        isOpen={showPrivacyPolicy} 
        onClose={() => setShowPrivacyPolicy(false)} 
      />
    </>
  );
};

export default CookieBanner;