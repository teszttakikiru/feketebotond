import React, { useState, useEffect } from 'react';
import { X, Percent, ShoppingBag, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const DiscountPopup = () => {
  const { t } = useTranslation();
  const [showPopup, setShowPopup] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 30 seconds
    const timer = setTimeout(() => {
      setShowPopup(true);
      // Small delay for animation
      setTimeout(() => setIsVisible(true), 100);
    }, 30000); // 30 seconds

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    // Wait for animation to complete before hiding
    setTimeout(() => setShowPopup(false), 300);
  };

  if (!showPopup) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closePopup}
      />
      
      {/* Popup */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none`}>
        <div 
          className={`bg-gradient-to-br from-yellow-400/95 via-yellow-500/95 to-orange-500/95 backdrop-blur-md border-2 border-yellow-300/50 rounded-2xl shadow-2xl max-w-md w-full pointer-events-auto transform transition-all duration-300 ${
            isVisible 
              ? 'scale-100 opacity-100 translate-y-0' 
              : 'scale-95 opacity-0 translate-y-4'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 pb-4">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-black/70 hover:text-black hover:bg-white/20 p-2 rounded-full transition-all duration-200"
            >
              <X className="h-5 w-5" />
            </button>
            
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full animate-pulse">
                <Percent className="h-12 w-12 text-black" />
              </div>
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-black text-center mb-2">
              🎉 {t('specialOffer')} 🎉
            </h3>
          </div>

          {/* Content */}
          <div className="px-6 pb-6">
            {/* Main Message */}
            <div className="bg-white/20 p-4 rounded-xl mb-4 border border-white/30">
              <div className="flex items-start space-x-3">
                <ShoppingBag className="h-6 w-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <p className="text-black font-semibold text-lg leading-relaxed">
                    {t('discountMessage')}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={closePopup}
                className="text-black/70 hover:text-black font-semibold py-2 transition-colors duration-200"
              >
                {t('closeLater')}
              </button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-2 -left-2 w-8 h-8 bg-white/30 rounded-full animate-ping"></div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-white/30 rounded-full animate-ping delay-1000"></div>
        </div>
      </div>
    </>
  );
};

export default DiscountPopup;