import React from 'react';
import { Phone, X, Mail, Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const Trainers = () => {
  const { t } = useTranslation();
  
  console.log('Trainers component rendered, current language:', t('qualifiedTrainers'));
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const openImageModal = (imageSrc: string, imageAlt: string) => {
    setSelectedImage({ src: imageSrc, alt: imageAlt });
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const trainers = [
    { name: 'Hackenberger Dorina', image: '/Hackenberger Dorina.webp', phone: '+36 30 912 38 60', email: null, facebook: null },
    { name: 'Hecz Noemi', image: '/Hecz Noemi.webp', phone: '+43 66 44 96 1700', email: null, facebook: null },
    { name: 'Jozsa Martina', image: '/Jozsa Martina.webp', phone: '+36 30 694 67 85', email: null, facebook: null },
    { name: 'Király Patrícia', image: '/kiralypatricia.webp', phone: '+36 30 327 6888', email: 'patricia.labodi01@gmail.com', facebook: null, instagram: '@patti_kiraly' },
    { name: 'Lamik-Glaser Rebeka', image: '/Lamik-Glaser Rebeka.webp', phone: '+36 70 430 23 36', email: null, facebook: null },
    { name: 'Marko Van Baggem', image: '/Marko Van Baggem.webp', phone: '+36 70 776 34 14', email: null, facebook: null },
    { name: 'Nyikos Fernanda', image: '/Nyikos Fernanda.webp', phone: '+36 30 956 61 70', email: null, facebook: null },
    { name: 'Olah Vivien', image: '/Olah Vivien.webp', phone: '+36 70 609 36 23', email: null, facebook: null },
    { name: 'Paar Laszlo', image: '/Paar Laszlo.webp', phone: '+36 70 317 50 99', email: null, facebook: null },
    { name: 'Santha Dorina', image: '/Santha Dorina.webp', phone: '+36 30 531 29 81', email: 'orina.a@icloud.com', facebook: null },
    { name: 'Sütő László', image: '/sutplaszlo.webp', phone: '+36 30 192 6705', email: null, facebook: 'Sütő László' },
    { name: 'Tóth Adrien', image: '/adrienntoth.webp', phone: '+36 20 253 6321', email: null, facebook: null, instagram: '@adrrytoth' },
  ];

  return (
    <section id="trainers" className="bg-gradient-to-b from-black via-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('qualifiedTrainers')} <span className="text-yellow-400">{t('trainersTitle')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('trainersDesc')}
          </p>
        </div>

        {/* Featured Dietitian */}
        <div className="mb-16 scroll-reveal">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 p-8 rounded-xl border-2 border-yellow-400/50 backdrop-blur-sm relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div 
                  className="w-32 h-32 rounded-lg overflow-hidden bg-black/40 cursor-pointer relative flex-shrink-0"
                  onClick={() => openImageModal('/Schmidt_Zsofia_v2.webp', 'Schmidt Zsófia')}
                >
                  <img
                    src="/Schmidt_Zsofia_v2.webp"
                    alt="Schmidt Zsófia"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  
                  {/* Click indicator */}
                  <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-6 h-6 bg-yellow-400/20 rounded-full flex items-center justify-center">
                      <span className="text-yellow-400 text-xs">🔍</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-2">Schmidt Zsófia</h3>
                  <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 mb-3">
                    <p className="text-lg text-white font-semibold">{t('dietitian')}</p>
                    <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
                      {t('gymDietitian')}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300 mb-4">
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                      <span>{t('personalizedDiets')}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                      <span>{t('bodyComposition')}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                      <span>{t('sportsNutrition')}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                      <span>{t('competitionPreparation')}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <a
                      href="tel:+36703230743"
                     className="inline-flex items-center justify-center space-x-2 bg-yellow-400 text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-yellow-300 transition-all duration-200 text-sm min-w-[90px] sm:min-w-0 sm:px-4 sm:py-2"
                    >
                     <Phone className="h-4 w-4" />
                      <span>{t('call')}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {trainers.filter(trainer => !trainer.isDietitian).map((trainer, index) => (
            <div
              key={index}
              className="scroll-reveal bg-gradient-to-br from-black/80 to-gray-900/80 p-6 rounded-xl border border-yellow-400/30 hover:border-yellow-400/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm group"
            >
              {trainer.image ? (
                <div 
                  className="aspect-square rounded-lg overflow-hidden mb-4 bg-black/40 cursor-pointer relative"
                  onClick={() => openImageModal(trainer.image, trainer.name)}
                >
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {/* Click indicator */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-6 h-6 bg-yellow-400/20 rounded-full flex items-center justify-center">
                      <span className="text-yellow-400 text-xs">🔍</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="aspect-square rounded-lg mb-4 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 border-2 border-yellow-400/40 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">👤</div>
                    <p className="text-yellow-400 font-semibold text-sm">{t('photoComingSoon')}</p>
                  </div>
                </div>
              )}
              <h3 className="text-lg font-bold text-yellow-400 text-center">
                {trainer.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2 justify-center">
                {trainer.phone && (
                  <a
                    href={`tel:${trainer.phone}`}
                    className="inline-flex items-center space-x-2 bg-yellow-400 text-black px-3 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-all duration-200 text-xs"
                  >
                    <Phone className="h-3 w-3" />
                    <span>{t('call')}</span>
                  </a>
                )}
                {trainer.email && (
                  <a
                    href={`mailto:${trainer.email}`}
                    className="inline-flex items-center space-x-2 bg-red-500 text-white px-3 py-2 rounded-lg font-semibold hover:bg-red-400 transition-all duration-200 text-xs"
                  >
                    <Mail className="h-3 w-3" />
                    <span>{t('email')}</span>
                  </a>
                )}
                {trainer.facebook && (
                  <a
                    href={`https://facebook.com/${encodeURIComponent(trainer.facebook)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-blue-500 transition-all duration-200 text-xs"
                  >
                    <Facebook className="h-3 w-3" />
                    <span>Facebook</span>
                  </a>
                )}
                {trainer.instagram && (
                  <a
                    href={`https://instagram.com/${trainer.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-2 rounded-lg font-semibold hover:from-purple-400 hover:to-pink-400 transition-all duration-200 text-xs"
                  >
                    <Instagram className="h-3 w-3" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeImageModal}
          >
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeImageModal}
                className="absolute -top-12 right-0 text-white hover:text-yellow-400 transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
              
              <div className="bg-black/80 p-4 rounded-xl border border-yellow-400/30">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="text-center mt-4">
                  <h3 className="text-xl font-bold text-yellow-400">{selectedImage.alt}</h3>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Trainers;