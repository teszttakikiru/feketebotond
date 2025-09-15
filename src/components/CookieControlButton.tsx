import React, { useState } from 'react';
import { Cookie, Settings, Check } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import PrivacyPolicy from './PrivacyPolicy';

const CookieControlButton = () => {
  const { t } = useTranslation();
  const device = useDeviceDetection();

  const getCurrentSettings = () => {
    const consent = localStorage.getItem('botond-cookie-consent');
    if (!consent) return null;
    return JSON.parse(consent);
  };

  const [showSettings, setShowSettings] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [cookieSettings, setCookieSettings] = useState(() => {
    const saved = getCurrentSettings();
    return saved || { necessary: true, analytics: false, marketing: false };
  });

  const resetCookieConsent = () => {
    localStorage.removeItem('botond-cookie-consent');
    window.location.reload();
  };

  const updateSettings = (settings: any) => {
    localStorage.setItem('botond-cookie-consent', JSON.stringify({
      ...settings,
      timestamp: new Date().toISOString()
    }));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('cookieConsentChanged', { 
      detail: settings 
    }));
    
    setCookieSettings(settings);
    setShowSettings(false);
    
    // Show success message instead of reload
    // Create a toast notification instead of alert
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300';
    toast.textContent = t('settingsUpdated');
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  const saveCustomSettings = () => {
    updateSettings(cookieSettings);
  };

  const currentSettings = getCurrentSettings();

  return (
    <>
      {/* Cookie Control Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setShowSettings(true)}
          className={`bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-3 rounded-full shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 hover:scale-110 group ${
            device.isMobile ? 'flex items-center justify-center' : ''
          }`}
          title={t('cookieSettings')}
        >
          <Cookie className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
        </button>
      </div>

      {/* Cookie Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-gradient-to-br from-gray-900/98 via-black/95 to-gray-800/98 backdrop-blur-xl border-2 border-yellow-400/40 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-yellow-400/30 to-yellow-500/20 p-3 rounded-xl">
                    <Settings className="h-6 w-6 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{t('cookieSettings')}</h3>
                </div>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
                >
                  ✕
                </button>
              </div>

              {/* Current Status */}
              {currentSettings && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl border border-green-500/30">
                  <h4 className="text-green-400 font-semibold mb-2">{t('currentSettings')}</h4>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
                    <div className="text-center">
                      <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${currentSettings.necessary ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                      <span className="text-gray-300">{t('necessary')}</span>
                    </div>
                    <div className="text-center">
                      <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${currentSettings.analytics ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                      <span className="text-gray-300">{t('analytics')}</span>
                    </div>
                    <div className="text-center">
                      <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${currentSettings.marketing ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                      <span className="text-gray-300">{t('marketing')}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Cookie Categories */}
              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <div className="bg-gradient-to-r from-black/60 to-gray-900/60 p-3 sm:p-4 rounded-xl border border-green-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold text-sm sm:text-base">{t('necessaryCookies')}</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">{t('necessaryCookiesDesc')}</p>
                    </div>
                    <div className="bg-green-500/20 text-green-400 font-semibold px-2 sm:px-3 py-1 rounded-full text-xs border border-green-500/30 whitespace-nowrap">
                      {t('always')}
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-black/60 to-gray-900/60 p-3 sm:p-4 rounded-xl border border-yellow-400/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold text-sm sm:text-base">{t('analyticsCookies')}</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">{t('analyticsCookiesDesc')}</p>
                    </div>
                    <label className="flex items-center space-x-2 sm:space-x-3">
                      <input
                        type="checkbox"
                        checked={cookieSettings.analytics}
                        onChange={(e) => setCookieSettings(prev => ({ ...prev, analytics: e.target.checked }))}
                        className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 bg-black border-yellow-400/30 rounded focus:ring-yellow-400 focus:ring-2"
                      />
                      <span className="text-yellow-400 font-semibold text-xs sm:text-sm whitespace-nowrap">
                        {cookieSettings.analytics ? t('enabled') : t('disabled')}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-black/60 to-gray-900/60 p-3 sm:p-4 rounded-xl border border-yellow-400/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold text-sm sm:text-base">{t('marketingCookies')}</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">{t('marketingCookiesDesc')}</p>
                    </div>
                    <label className="flex items-center space-x-2 sm:space-x-3">
                      <input
                        type="checkbox"
                        checked={cookieSettings.marketing}
                        onChange={(e) => setCookieSettings(prev => ({ ...prev, marketing: e.target.checked }))}
                        className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 bg-black border-yellow-400/30 rounded focus:ring-yellow-400 focus:ring-2"
                      />
                      <span className="text-yellow-400 font-semibold text-xs sm:text-sm whitespace-nowrap">
                        {cookieSettings.marketing ? t('enabled') : t('disabled')}
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 sm:gap-3">
                <button
                  onClick={() => updateSettings({ necessary: true, analytics: true, marketing: true })}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-green-400 hover:to-green-500 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-green-400/30 text-sm sm:text-base"
                >
                  <span>{t('acceptAll')}</span>
                </button>

                <button
                  onClick={() => updateSettings({ necessary: true, analytics: false, marketing: false })}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-200 shadow-lg hover:shadow-yellow-400/30 text-sm sm:text-base"
                >
                  {t('acceptNecessary')}
                </button>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button
                  onClick={saveCustomSettings}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-blue-400 hover:to-blue-500 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-400/30 text-sm sm:text-base"
                >
                  <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>{t('saveSettings')}</span>
                </button>

                <button
                  onClick={resetCookieConsent}
                  className="text-red-400 hover:text-red-300 px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-red-400/10 border border-transparent hover:border-red-400/30 text-sm sm:text-base"
                >
                  {t('resetSettings')}
                </button>
                </div>
              </div>

              {/* Privacy Policy Link */}
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-yellow-400/30 text-center">
                <button 
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="text-yellow-400 hover:text-yellow-300 underline hover:no-underline transition-all duration-200 text-xs sm:text-sm"
                >
                  {t('privacyPolicy')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      <PrivacyPolicy 
        isOpen={showPrivacyPolicy} 
        onClose={() => setShowPrivacyPolicy(false)} 
      />
    </>
  );
};

export default CookieControlButton;