import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const About = () => {
  const { t } = useTranslation();
  
  console.log('About component rendered, current language:', t('whyBotond'));

  return (
    <section id="about" className="bg-gradient-to-b from-black via-gray-900 to-black py-20 relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-64 h-64 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-48 h-48 bg-yellow-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('whyBotond')} <span className="text-yellow-400">{t('whyBotondFitness')}</span>?
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-4">
              {t('whyTrain')}
            </h3>
            <p className="text-xl text-white font-bold mb-6">
              {t('showWhy')}
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="scroll-reveal bg-gradient-to-br from-black/80 to-gray-900/80 p-8 md:p-12 rounded-2xl border border-yellow-400/30 mb-16 backdrop-blur-sm hover:border-yellow-400/50 transition-all duration-300">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-yellow-400 mb-8">{t('impressiveNumbers')}</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            <div className="scroll-reveal scroll-reveal-delay-1 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">2000 m²</div>
              <p className="text-white">{t('totalGym')}</p>
            </div>
            <div className="scroll-reveal scroll-reveal-delay-2 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">25</div>
              <p className="text-white">{t('worldBrandMachines')}</p>
            </div>
            <div className="scroll-reveal scroll-reveal-delay-3 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">55</div>
              <p className="text-white">{t('cardioMachines')}</p>
            </div>
            <div className="scroll-reveal scroll-reveal-delay-1 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">132</div>
              <p className="text-white">{t('fitnessMachines')}</p>
            </div>
            <div className="scroll-reveal scroll-reveal-delay-2 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">97</div>
              <p className="text-white">{t('benches')}</p>
            </div>
            <div className="scroll-reveal scroll-reveal-delay-3 bg-yellow-400/10 p-6 rounded-xl hover:bg-yellow-400/20 transition-all duration-300 hover:scale-105 border border-yellow-400/20 hover:border-yellow-400/40">
              <div className="text-4xl font-bold text-yellow-400 mb-2">8,5 t</div>
              <p className="text-white">{t('weight')}</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-lg text-gray-300 leading-relaxed">
              {t('visitText')}
            </p>
          </div>
        </div>

        {/* Main Message */}
        <div className="text-center mb-16 scroll-reveal">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('mainMessage')}
          </h3>
          <div className="text-xl text-yellow-400 font-bold">
            {t('hardcoreTraining')}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="scroll-reveal scroll-reveal-delay-1 bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-xl border border-yellow-400/30 text-center hover:border-yellow-400/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
            <h4 className="text-2xl font-bold text-yellow-400 mb-4">{t('familyAtmosphereTitle')}</h4>
            <p className="text-gray-300 leading-relaxed">
              {t('familyAtmosphereDesc')}
            </p>
          </div>
          
          <div className="scroll-reveal scroll-reveal-delay-2 bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-xl border border-yellow-400/30 text-center hover:border-yellow-400/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
            <h4 className="text-2xl font-bold text-yellow-400 mb-4">{t('proEquipmentTitle')}</h4>
            <p className="text-gray-300 leading-relaxed">
              {t('proEquipmentDesc')}
            </p>
          </div>
          
          <div className="scroll-reveal scroll-reveal-delay-3 bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-xl border border-yellow-400/30 text-center hover:border-yellow-400/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
            <h4 className="text-2xl font-bold text-yellow-400 mb-4">{t('experienceTitle')}</h4>
            <p className="text-gray-300 leading-relaxed">
              {t('experienceDesc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;