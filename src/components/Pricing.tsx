import React from 'react';
import { Star, Users, GraduationCap, CreditCard } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const Pricing = () => {
  const { t } = useTranslation();
  
  console.log('Pricing component rendered, current language:', t('ticketPrices'));

  const pricingPlans = [
    {
      type: 'dailyPass' as const,
      studentPrice: '1.450 Ft',
      normalPrice: '1.770 Ft',
      popular: false,
      icon: CreditCard
    },
    {
      type: 'monthlyPass' as const,
      studentPrice: '10.900 Ft',
      normalPrice: '13.000 Ft',
      popular: true,
      icon: Star
    },
    {
      type: 'threeMonthPass' as const,
      studentPrice: '29.000 Ft',
      normalPrice: '34.300 Ft',
      popular: false,
      icon: CreditCard
    },
    {
      type: 'yearlyPass' as const,
      studentPrice: '109.000 Ft',
      normalPrice: '130.000 Ft',
      popular: false,
      icon: CreditCard
    }
  ];

  return (
    <section id="pricing" className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-yellow-400">{t('ticketPrices')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('pricingDesc')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 scroll-reveal">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`relative bg-black/50 p-6 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  plan.popular 
                    ? 'border-yellow-400 shadow-lg shadow-yellow-400/30' 
                    : 'border-yellow-400/30 hover:border-yellow-400/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                      <Star className="h-4 w-4" />
                      <span>{t('popular')}</span>
                      <Star className="h-4 w-4" />
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <div className="bg-yellow-400/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-yellow-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-6">{t(plan.type as any)}</h3>
                  
                  {/* Student Price */}
                  <div className="mb-4 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <GraduationCap className="h-5 w-5 text-green-400" />
                      <span className="text-green-400 font-semibold">{t('student')}</span>
                    </div>
                    <div className="text-3xl font-bold text-green-400">{plan.studentPrice}</div>
                  </div>
                  
                  {/* Normal Price */}
                  <div className="p-4 bg-yellow-400/15 rounded-lg border border-yellow-400/30">
                    <div className="text-gray-300 font-semibold mb-2">{t('normal')}</div>
                    <div className="text-3xl font-bold text-yellow-400">{plan.normalPrice}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Family Plan */}
        <div className="max-w-2xl mx-auto mb-12 scroll-reveal">
          <div className="bg-black/80 p-8 rounded-xl border border-yellow-400/30">
            <div className="text-center">
              <div className="bg-yellow-400/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-yellow-400" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{t('familyPass')}</h3>
              <div className="text-4xl font-bold text-yellow-400 mb-2">10.900 Ft</div>
              <p className="text-gray-300 text-lg">{t('perMonthFrom4')}</p>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="scroll-reveal bg-black/80 p-8 rounded-2xl border border-yellow-400/30">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Star className="h-6 w-6 text-yellow-400" />
              <h3 className="text-2xl font-bold text-yellow-400">{t('importantInfo')}</h3>
              <Star className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
          
          <div className="space-y-4 text-center">
            <div className="bg-yellow-400/15 p-4 rounded-lg border border-yellow-400/30 inline-block">
              <p className="text-white text-lg">
                <span className="font-bold text-yellow-400">{t('membershipCardFee')}</span> 1.000 Ft {t('oneTime')}
              </p>
            </div>
            
            <p className="text-white text-lg">
              <span className="text-green-400 font-semibold">{t('studentDiscount')}</span> {t('studentDiscountDesc')}
            </p>
          </div>
        </div>

        {/* Age Restrictions */}
        <div className="scroll-reveal bg-red-500/10 p-8 rounded-2xl border border-red-500/30 mt-12">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <h3 className="text-2xl font-bold text-red-400">{t('ageRestrictions')}</h3>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-red-500/20 p-4 rounded-lg border border-red-500/40 text-center">
              <h4 className="text-red-400 font-bold mb-2">{t('under12')}</h4>
              <p className="text-gray-300 text-sm">{t('under12Desc')}</p>
            </div>
            
            <div className="bg-orange-500/20 p-4 rounded-lg border border-orange-500/40 text-center">
              <h4 className="text-orange-400 font-bold mb-2">{t('age12to14')}</h4>
              <p className="text-gray-300 text-sm">{t('age12to14Desc')}</p>
            </div>
            
            <div className="bg-green-500/20 p-4 rounded-lg border border-green-500/40 text-center">
              <h4 className="text-green-400 font-bold mb-2">{t('age14plus')}</h4>
              <p className="text-gray-300 text-sm">{t('age14plusDesc')}</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-yellow-400/15 p-4 rounded-lg border border-yellow-400/30 inline-block">
              <p className="text-white">
                <span className="font-bold text-yellow-400">{t('importantNote')}:</span> {t('ageVerificationRequired')}
              </p>
            </div>
          </div>
        </div>
        {/* Call to Action */}
        <div className="text-center mt-12 scroll-reveal">
          <a
            href="#contact"
            className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <span>{t('applyNow')}</span>
          </a>
        </div>

        {/* Video Section */}
        <div className="mt-20 scroll-reveal">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('showWhatYouGet')} <span className="text-yellow-400">{t('whatYouGetForIt')}</span>
            </h3>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/80 p-6 rounded-xl border border-yellow-400/30">
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/Lr_ZRRXtKoQ" 
                  title="INSTANTFILM | Cutler-Botond Fitness" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;