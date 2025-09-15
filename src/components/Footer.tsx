import React from 'react';
import { useState } from 'react';
import { Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const Footer = () => {
  const { t } = useTranslation();
  const [logoLoaded, setLogoLoaded] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-yellow-400/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative h-10 w-10">
                {!logoLoaded && (
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse flex items-center justify-center">
                    <span className="text-yellow-400 text-xs">📷</span>
                  </div>
                )}
                <img 
                  src="/botondlogo11kb.webp" 
                  alt="Botond Fitness Logo" 
                  className={`h-10 w-10 object-contain transition-opacity duration-300 ${
                    logoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setLogoLoaded(true)}
                  onError={() => console.error('Footer logo failed to load')}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400">BOTOND FITNESS</h3>
                <p className="text-xs text-gray-400">{t('oldSchoolGym')}</p>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t('visitText')}
            </p>
            
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/botondmovar"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-400/10 p-3 rounded-lg hover:bg-yellow-400/20 transition-colors group"
              >
                <Facebook className="h-5 w-5 text-yellow-400 group-hover:text-yellow-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  {t('homepage')}
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  {t('aboutUs')}
                </a>
              </li>
              <li>
                <a href="#sections" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  {t('sectionsLink')}
                </a>
              </li>
              <li>
                <a href="#trainers" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  {t('trainersLink')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">{t('contactLink')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-yellow-400 mt-1 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>9200 Mosonmagyaróvár</p>
                  <p>Kálnoki utca 11.</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                <a 
                  href="tel:+36703355733" 
                  className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                >
                  +36 70 335 5733
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                <a 
                  href="mailto:cutlermovar@gmail.com" 
                  className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                >
                  cutlermovar@gmail.com
                </a>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-yellow-400/20">
              <h5 className="text-white font-semibold mb-2 text-sm">{t('openingHours')}</h5>
              <div className="text-gray-400 text-sm space-y-1">
                <p>{t('mondayFriday')}</p>
                <p>{t('weekends')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-yellow-400/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Botond Fitness. {t('allRightsReserved')}
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t('terms')}
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t('privacy')}
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t('faq')}
              </a>
              <button 
                onClick={() => {
                  localStorage.removeItem('botond-cookie-consent');
                  window.location.reload();
                }}
                className="text-gray-400 hover:text-yellow-400 transition-colors text-xs"
                title="Cookie beállítások visszaállítása"
              >
                🍪 Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;