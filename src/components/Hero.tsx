import React from 'react';
import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useDeviceDetection } from '../hooks/useDeviceDetection';

const Hero = () => {
  const { t, updateTrigger } = useTranslation();
  const device = useDeviceDetection();
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  console.log('Hero component rendered');
  console.log('Current language test:', t('botondTitle'), 'Update trigger:', updateTrigger);

  return (
    <section id="hero" className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-yellow-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-yellow-400 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="scroll-reveal-left">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative h-16 md:h-20 w-16 md:w-20">
                {!logoLoaded && !logoError && (
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse flex items-center justify-center">
                    <span className="text-yellow-400 text-xs">📷</span>
                  </div>
                )}
                {logoError && (
                  <div className="absolute inset-0 bg-red-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-red-400 text-xs">❌</span>
                  </div>
                )}
                <img 
                  src="/botondlogo11kb.webp" 
                  alt="Botond Fitness Logo" 
                  className={`h-16 md:h-20 w-16 md:w-20 object-contain transition-opacity duration-300 ${
                    logoLoaded ? 'animate-bounce opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => {
                    console.log('Logo loaded successfully');
                    setLogoLoaded(true);
                  }}
                  onError={() => {
                    console.error('Logo failed to load');
                    setLogoError(true);
                  }}
                />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold">
                <span className="text-yellow-400">{t('botondTitle')}</span><br />
                <span className="text-white">FITNESS</span>
              </h1>
            </div>
            <p className="text-lg md:text-xl text-gray-300 mb-8">{t('sinceText')}</p>
            <p className="text-xl md:text-2xl text-yellow-400 font-bold mb-8 text-center animate-pulse">{t('realOldSchool')}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center bg-black/60 p-4 rounded-lg border border-yellow-400/30 hover:border-yellow-400/60 hover:bg-black/80 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-yellow-400 mb-2">{t('yearsExperience')}</div>
                <div className="text-white font-semibold">{t('experience')}</div>
              </div>
              <div className="text-center bg-black/60 p-4 rounded-lg border border-yellow-400/30 hover:border-yellow-400/60 hover:bg-black/80 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-yellow-400 mb-2">{t('hardcore')}</div>
                <div className="text-white font-semibold">{t('training')}</div>
              </div>
              <div className="text-center bg-black/60 p-4 rounded-lg border border-yellow-400/30 hover:border-yellow-400/60 hover:bg-black/80 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-yellow-400 mb-2">{t('familyAtmosphere')}</div>
                <div className="text-white font-semibold">{t('atmosphere')}</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#pricing"
                key={`apply-${updateTrigger}`}
                className={`bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-200 text-center transform hover:scale-105 shadow-lg hover:shadow-yellow-400/30 rounded-lg ${
                  device.isMobile 
                    ? 'px-10 py-4 text-xl' 
                    : 'px-8 py-3'
                }`}
              >
                {t('applyNow')}
              </a>
              
              {device.isMobile && (
                <a
                  href="tel:+36703355733"
                  key={`call-${updateTrigger}`}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-lg font-bold hover:from-green-400 hover:to-green-500 transition-all duration-200 text-center transform hover:scale-105 shadow-lg hover:shadow-green-400/30 text-xl flex items-center justify-center space-x-2"
                >
                  <span>📞</span>
                  <span>{t('callNow')}</span>
                </a>
              )}
            </div>
          </div>

          <div className={`scroll-reveal-right bg-gradient-to-br from-black/80 to-gray-900/80 rounded-xl border border-yellow-400/30 w-full max-w-2xl backdrop-blur-sm hover:border-yellow-400/50 transition-all duration-300 ${
            device.isMobile ? 'p-4' : 'p-6'
          }`}>
            <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">{t('littleTaste')}</h3>
            
            <div className={`aspect-video rounded-lg overflow-hidden shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300 ${
              device.connectionType === 'slow-2g' || device.connectionType === '2g' ? 'bg-black/60 flex items-center justify-center' : ''
            }`}>
              {device.connectionType === 'slow-2g' || device.connectionType === '2g' ? (
                <div className="text-center text-white">
                  <div className="text-4xl mb-4">🎥</div>
                  <p className="text-lg font-semibold mb-2">{t('videoAvailable')}</p>
                  <a 
                    href="https://www.youtube.com/watch?v=LL4IumtLTdA" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-500 transition-colors inline-block"
                  >
                    {t('watchOnYoutube')}
                  </a>
                </div>
              ) : (
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/LL4IumtLTdA" 
                title="Botond Fitness" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="w-full h-full"
              />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;