import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useDeviceDetection } from '../hooks/useDeviceDetection';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [cutlerLogoLoaded, setCutlerLogoLoaded] = useState(false);
  const { t, currentLanguage, changeLanguage } = useTranslation();
  const device = useDeviceDetection();

  const navItems = [
    { name: t('home'), href: '#hero' },
    { name: t('about'), href: '#about' },
    { name: t('sections'), href: '#sections' },
    { name: t('trainers'), href: '#trainers' },
    { name: t('prices'), href: '#pricing' },
    { name: t('contact'), href: '#contact' },
  ];

  const languages = [
    { code: 'hu', name: 'Magyar', flag: '🇭🇺' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
    { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  ];

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  return (
    <header className="bg-gradient-to-r from-black/95 via-gray-900/95 to-black/95 backdrop-blur-md fixed w-full top-0 z-50 border-b border-yellow-400/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-6">
            {/* Botond Fitness Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative h-12 w-12">
                {!logoLoaded && (
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse flex items-center justify-center">
                    <span className="text-yellow-400 text-xs">📷</span>
                  </div>
                )}
                <img 
                  src="/botondlogo11kb.webp" 
                  alt="Botond Fitness Logo" 
                  className={`h-12 w-12 object-contain transition-opacity duration-300 ${
                    logoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setLogoLoaded(true)}
                  onError={() => console.error('Botond logo failed to load')}
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-yellow-400">BOTOND FITNESS</h1>
                <p className="text-xs text-gray-300">{t('oldSchoolGym')}</p>
              </div>
            </div>
            
            {/* Separator */}
            <div className="hidden md:block w-px h-12 bg-yellow-400/40"></div>
            
            {/* Cutler Gym Logo */}
            <a 
              href="https://cutlermovar.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex items-center space-x-3 hover:opacity-80 transition-opacity group"
            >
              <div className="relative h-10 w-10">
                {!cutlerLogoLoaded && (
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse flex items-center justify-center">
                    <span className="text-yellow-400 text-xs">📷</span>
                  </div>
                )}
                <img 
                  src="/cutler 2.0.webp" 
                  alt="Cutler Gym Logo" 
                  className={`h-10 w-10 object-contain transition-opacity duration-300 ${
                    cutlerLogoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setCutlerLogoLoaded(true)}
                  onError={() => console.error('Cutler logo failed to load')}
                />
              </div>
              <div>
                <h2 className="text-lg font-bold text-yellow-400 group-hover:text-yellow-300 transition-colors">CUTLER GYM</h2>
                <p className="text-xs text-gray-300">{t('visitUs')}</p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-gray-300 hover:text-yellow-400 transition-all duration-200 font-medium relative group ${
                  device.isTouch ? 'py-2 px-1' : ''
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
              </a>
            ))}
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className={`flex items-center space-x-2 text-gray-300 hover:text-yellow-400 transition-colors duration-200 font-medium ${
                  device.isTouch ? 'py-2 px-2' : ''
                }`}
              >
                <Globe className="h-4 w-4" />
                <span>{currentLang?.flag}</span>
                <span className="text-sm">{currentLang?.name}</span>
              </button>
              
              {isLanguageMenuOpen && (
                <div className="absolute right-0 mt-2 min-w-max bg-black/95 backdrop-blur-md border border-yellow-400/30 rounded-lg shadow-lg py-2 z-50">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        changeLanguage(language.code as any);
                        setIsLanguageMenuOpen(false);
                      }}
                      className={`w-full text-left transition-colors duration-200 flex items-center space-x-3 ${
                        device.isTouch ? 'px-4 py-3 text-base' : 'px-4 py-2 text-sm'
                      } ${
                        currentLanguage === language.code
                          ? 'text-yellow-400 bg-yellow-400/10'
                          : 'text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/5'
                      }`}
                    >
                      <span className="text-lg flex-shrink-0">{language.flag}</span>
                      <span>{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile menu button and language selector */}
          <div className="md:hidden flex items-center space-x-4">
            {/* Mobile Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className="flex items-center space-x-1 text-yellow-400 hover:text-yellow-300 transition-colors p-2"
              >
                <Globe className="h-5 w-5" />
                <span>{currentLang?.flag}</span>
              </button>
              
              {isLanguageMenuOpen && (
                <div className="absolute right-0 mt-2 min-w-max bg-black/95 backdrop-blur-md border border-yellow-400/30 rounded-lg shadow-lg py-2 z-50">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        changeLanguage(language.code as any);
                        setIsLanguageMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm transition-colors duration-200 flex items-center space-x-3 ${
                        currentLanguage === language.code
                          ? 'text-yellow-400 bg-yellow-400/10'
                          : 'text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/5'
                      }`}
                    >
                      <span className="text-lg flex-shrink-0">{language.flag}</span>
                      <span>{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Cutler Logo */}
            <a 
              href="https://cutlermovar.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity inline-block leading-none flex items-center"
            >
              <div className="relative h-12 w-12">
                {!cutlerLogoLoaded && (
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse flex items-center justify-center">
                    <span className="text-yellow-400 text-sm">📷</span>
                  </div>
                )}
                <img 
                  src="/cutler 2.0.webp" 
                  alt="Cutler Gym Logo" 
                  className={`h-12 w-12 object-contain block transition-opacity duration-300 ${
                    cutlerLogoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setCutlerLogoLoaded(true)}
                  onError={() => console.error('Mobile Cutler logo failed to load')}
                />
              </div>
            </a>

            <button
              className="text-yellow-400 hover:text-yellow-300 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-yellow-400/30 py-4 bg-black/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 font-medium py-2 px-2 text-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;