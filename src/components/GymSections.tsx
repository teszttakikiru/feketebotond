import React from 'react';
import { useState } from 'react';
import { Users, Heart, Dumbbell, Sun, Coffee, ShirtIcon, UserRound, X } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const GymSections = () => {
  const { t } = useTranslation();
  
  console.log('GymSections component rendered, current language:', t('gymSections'));
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const openImageModal = (imageSrc: string, imageAlt: string) => {
    setSelectedImage({ src: imageSrc, alt: imageAlt });
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const sections = [
    {
      icon: Coffee,
      title: t('reception'),
      description: t('receptionDesc'),
      features: [t('infoAndAdvice'), t('membershipManagement'), t('comfortableWaiting'), t('friendlyEnvironment')],
      color: 'from-orange-500/20 to-orange-600/20',
      images: [
        { src: '/recepcio 2.webp', alt: 'Recepció - Főtér' },
        { src: '/botond rec.webp', alt: 'Recepció - Belső tér' }
      ]
    },
    {
      icon: Users,
      title: t('menSection'),
      description: t('menSectionDesc'),
      features: [t('separateEntrance'), t('fullEquipment'), t('professionalEnvironment'), t('experiencedTrainers')],
      color: 'from-blue-500/20 to-blue-600/20',
      images: [
        { src: '/botond f 2.webp', alt: 'Férfi részleg - Edzőgépek' },
        { src: '/botond f 3.webp', alt: 'Férfi részleg - Súlyzós terület' },
        { src: '/botond F.webp', alt: 'Férfi részleg - Általános nézet' },
        { src: '/ferfi 1.webp', alt: 'Férfi részleg - Edzés közben' },
        { src: '/ferfi 3.webp', alt: 'Férfi részleg - Géppark' },
        { src: '/ferfi 5.webp', alt: 'Férfi részleg - Edzőterület' },
        { src: '/ferfi 6.webp', alt: 'Férfi részleg - Felszerelés' },
        { src: '/ferfi 7.webp', alt: 'Férfi részleg - Edzési környezet' },
        { src: '/ferfi 4.webp', alt: 'Férfi részleg - Gépsor' }
      ]
    },
    {
      icon: Heart,
      title: t('womenSection'),
      description: t('womenSectionDesc'),
      features: [t('airConditioned'), t('area140'), t('specializedMachines'), t('femaleTrainers')],
      color: 'from-pink-500/20 to-pink-600/20',
      images: [
        { src: '/noi 2.webp', alt: 'Női részleg - Edzőgépek' },
        { src: '/noi 3.webp', alt: 'Női részleg - Kardiózóna' },
        { src: '/noi 4.webp', alt: 'Női részleg - Funkcionális terület' },
        { src: '/noi 5.webp', alt: 'Női részleg - Súlyzós rész' },
        { src: '/noi 6.webp', alt: 'Női részleg - Általános nézet' },
        { src: '/noi 1.webp', alt: 'Női részleg - Edzési környezet' }
      ]
    },
    {
      icon: Dumbbell,
      title: t('hardcoreSection'),
      description: t('hardcoreSectionDesc'),
      features: [t('freeWeightTraining'), t('proEnvironment'), t('powerlifting'), t('competitionPrep')],
      color: 'from-red-500/20 to-red-600/20',
      images: [
        { src: '/hardcore/ botond h 2.webp', alt: 'Hardcore részleg - Szabadsúlyos terület' },
        { src: '/botond h 4.webp', alt: 'Hardcore részleg - Erőemelő platform' },
        { src: '/botond h.webp', alt: 'Hardcore részleg - Általános nézet' },
        { src: '/botond h 3.webp', alt: 'Hardcore részleg - Profi felszerelés' }
      ]
    },
    {
      icon: Sun,
      title: t('outdoorSection'),
      description: t('outdoorSectionDesc'),
      features: [t('outdoorTraining'), t('functionalTraining'), t('freshAir'), t('variousEnvironment')],
      color: 'from-green-500/20 to-green-600/20',
      images: [
        { src: '/kinti 2.webp', alt: 'Kültéri részleg - Kültéri edzés' },
        { src: '/kinti 3.webp', alt: 'Kültéri részleg - Szabadtéri tréning' }
      ]
    },
    {
      icon: ShirtIcon,
      title: t('menLocker'),
      description: t('menLockerDesc'),
      features: [t('spaciousLocker'), t('showers'), t('secureLockers'), t('cleanEnvironment')],
      color: 'from-blue-500/20 to-blue-600/20',
      images: [
        { src: '/botond f o.webp', alt: 'Férfi öltöző - Általános nézet' },
        { src: '/ferfi o 2.webp', alt: 'Férfi öltöző - Szekrények' },
        { src: '/ferfi o 3.webp', alt: 'Férfi öltöző - Zuhanyzók' }
      ]
    },
    {
      icon: UserRound,
      title: t('womenLocker'),
      description: t('womenLockerDesc'),
      features: [t('spaciousLocker'), t('showers'), t('secureLockers'), t('cleanEnvironment')],
      color: 'from-pink-500/20 to-pink-600/20',
      images: [
        { src: '/botonf noi o.webp', alt: 'Női öltöző - Általános nézet' },
        { src: '/noi o 2.webp', alt: 'Női öltöző - Szekrények és zuhanyzók' }
      ]
    }
  ];

  return (
    <section id="sections" className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('gymSections')} <span className="text-yellow-400">{t('gymSectionsTitle')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('sectionsDesc')}
          </p>
        </div>

        <div className="space-y-12">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="scroll-reveal bg-black/80 p-8 rounded-2xl border border-yellow-400/30 hover:border-yellow-400/50 transition-all duration-300 group"
              >
                {/* Image Section */}
                {section.images.length > 0 && (
                  <div className="mb-6">
                    {/* Section Title */}
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon className="h-8 w-8 text-yellow-400" />
                      <h3 className="text-2xl font-bold text-yellow-400">{section.title}</h3>
                    </div>
                    
                  <div className={`grid gap-4 ${
                    section.title === t('reception')
                      ? 'grid-cols-1 md:grid-cols-2' 
                     : section.title === t('hardcoreSection')
                     ? 'grid-cols-1 md:grid-cols-2'
                     : section.title === t('outdoorSection')
                     ? 'grid-cols-1 md:grid-cols-2'
                      : section.title === t('menLocker')
                      ? 'grid-cols-1 md:grid-cols-3'
                      : section.title === t('womenLocker')
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  }`}>
                    {section.images.map((image, imageIndex) => (
                      <div 
                        key={imageIndex} 
                        className={`rounded-xl overflow-hidden bg-black/60 relative ${
                        section.title === t('outdoorSection')
                          ? 'aspect-video' 
                          : 'aspect-video'
                        } cursor-pointer group`}
                        onClick={() => openImageModal(image.src, image.alt)}
                      >
                        <img 
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
                    ))}
                  </div>
                  </div>
                )}

                {/* Placeholder for sections without images */}
                {section.images.length === 0 && (
                  <div className="mb-6">
                    <div className="bg-black/40 rounded-xl p-12 text-center border border-yellow-400/20">
                      <div className="text-6xl mb-4">
                        {section.title === t('menLocker') ? '👔' : '👗'}
                      </div>
                      <p className="text-gray-400 text-lg">
                        {section.description}
                      </p>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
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
                  className="max-w-full max-h-full object-contain rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default GymSections;