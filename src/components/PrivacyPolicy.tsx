import React, { useState } from 'react';
import { X, Shield, Eye, Cookie, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-black/95 to-gray-900/95 backdrop-blur-md border border-yellow-400/30 rounded-xl shadow-2xl max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-yellow-400/30">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-400/20 p-2 rounded-lg">
              <Shield className="h-6 w-6 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">{t('privacyPolicyTitle')}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="space-y-8 text-gray-300">
            
            {/* 1. Általános információk */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                {t('generalInfo')}
              </h3>
              <div className="space-y-4">
                <p><strong className="text-white">{t('dataController')}:</strong> Botond Fitness Edzőterem</p>
                <p><strong className="text-white">{t('address')}:</strong> 9200 Mosonmagyaróvár, Kálnoki utca 11.</p>
                <p><strong className="text-white">{t('phone')}:</strong> +36 70 335 5733</p>
                <p><strong className="text-white">Email:</strong> cutlermovar@gmail.com</p>
                <p><strong className="text-white">{t('website')}:</strong> botondfitness.hu</p>
              </div>
            </section>

            {/* 2. Adatkezelés célja */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('dataProcessingPurpose')}</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li>{t('websiteOperation')}</li>
                <li>{t('contactHandling')}</li>
                <li>{t('serviceProvision')}</li>
                <li>{t('legalObligations')}</li>
                <li>{t('marketingActivities')}</li>
              </ul>
            </section>

            {/* 3. Kezelt adatok */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('processedData')}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">{t('personalData')}</h4>
                  <ul className="text-sm space-y-1">
                    <li>• {t('name')}</li>
                    <li>• Email cím</li>
                    <li>• {t('phoneNumber')}</li>
                    <li>• {t('message')}</li>
                  </ul>
                </div>
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">{t('technicalData')}</h4>
                  <ul className="text-sm space-y-1">
                    <li>• IP cím</li>
                    <li>• {t('browserType')}</li>
                    <li>• {t('operatingSystem')}</li>
                    <li>• {t('visitTime')}</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 4. Sütik (Cookies) */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Cookie className="h-5 w-5 mr-2" />
                {t('cookiesSection')}
              </h3>
              <div className="space-y-4">
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">{t('necessaryCookies')}</h4>
                  <p className="text-sm">{t('necessaryCookiesDesc')}</p>
                  <p className="text-sm mt-2"><strong>{t('retention')}:</strong> {t('sessionEnd')}</p>
                </div>
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">{t('analyticsCookies')}</h4>
                  <p className="text-sm">{t('analyticsCookiesDesc')}</p>
                  <p className="text-sm mt-2"><strong>{t('retention')}:</strong> 26 hónap</p>
                  <p className="text-sm mt-1"><strong>Szolgáltató:</strong> Google LLC (USA)</p>
                </div>
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">{t('marketingCookies')}</h4>
                  <p className="text-sm">{t('marketingCookiesDesc')}</p>
                  <p className="text-sm mt-2"><strong>{t('retention')}:</strong> Session alapú</p>
                  <p className="text-sm mt-1"><strong>Szolgáltató:</strong> Convocore (EU)</p>
                </div>
              </div>
            </section>

            {/* 5. Jogalap */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('legalBasis')}</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>{t('consent')}:</strong> {t('consentDesc')}</li>
                <li><strong>{t('legitimateInterest')}:</strong> {t('legitimateInterestDesc')}</li>
                <li><strong>{t('contractualObligation')}:</strong> {t('contractualObligationDesc')}</li>
              </ul>
            </section>

            {/* 6. Adatmegőrzés */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('dataRetention')}</h3>
              <div className="space-y-4">
                <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-3">Adatmegőrzési időszakok:</h4>
                  <ul className="space-y-2">
                    <li><strong>{t('contactForms')}:</strong> 3 év (számviteli törvény alapján)</li>
                    <li><strong>{t('websiteLogs')}:</strong> 1 év (biztonsági célból)</li>
                    <li><strong>{t('marketingData')}:</strong> {t('untilWithdrawal')} vagy 5 év</li>
                    <li><strong>Süti beleegyezés:</strong> 12 hónap (automatikus lejárat)</li>
                    <li><strong>Google Analytics:</strong> 26 hónap (Google beállítás)</li>
                    <li><strong>Session sütik:</strong> Böngésző bezárásáig</li>
                    <li><strong>Nyelvi beállítás:</strong> Határozatlan ideig (helyi tárolás)</li>
                  </ul>
                </div>
                
                <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                  <h4 className="font-semibold text-blue-400 mb-2">Automatikus törlés:</h4>
                  <p className="text-sm text-gray-300">
                    Az adatok automatikusan törlésre kerülnek a megőrzési időszak lejártával. 
                    Kérésre korábban is törölhetők.
                  </p>
                </div>
              </div>
            </section>

            {/* 7. Adattovábbítás */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('dataTransfer')}</h3>
              <div className="space-y-4">
                <p className="text-gray-300">{t('dataTransferDesc')}</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                    <h4 className="font-semibold text-green-400 mb-2">EU-n belüli szolgáltatók:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Convocore (EU) - Chat szolgáltatás</li>
                      <li>• Helyi tárhely szolgáltatók</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/20">
                    <h4 className="font-semibold text-orange-400 mb-2">USA szolgáltatók (megfelelőségi garanciákkal):</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Netlify (hosting)</li>
                      <li>• Google Analytics</li>
                      <li>• EmailJS</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-yellow-400/10 p-4 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-yellow-400 mb-2">Adatvédelmi garanciák:</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Standard Contractual Clauses (SCC) alkalmazása</li>
                    <li>• Adatvédelmi hatásvizsgálat elvégzése</li>
                    <li>• Titkosított adatátvitel (HTTPS/TLS)</li>
                    <li>• Minimális adatátvitel elve</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 8. Érintetti jogok */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                {t('dataSubjectRights')}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                    <h4 className="font-semibold text-green-400">{t('rightToAccess')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToAccessDesc')}</p>
                  </div>
                  <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                    <h4 className="font-semibold text-blue-400">{t('rightToRectification')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToRectificationDesc')}</p>
                  </div>
                  <div className="bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                    <h4 className="font-semibold text-red-400">{t('rightToErasure')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToErasureDesc')}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-purple-500/10 p-3 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold text-purple-400">{t('rightToPortability')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToPortabilityDesc')}</p>
                  </div>
                  <div className="bg-orange-500/10 p-3 rounded-lg border border-orange-500/20">
                    <h4 className="font-semibold text-orange-400">{t('rightToObject')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToObjectDesc')}</p>
                  </div>
                  <div className="bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                    <h4 className="font-semibold text-yellow-400">{t('rightToComplain')}</h4>
                    <p className="text-sm text-gray-300">{t('rightToComplainDesc')}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 9. Kapcsolat */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                {t('contactForPrivacy')}
              </h3>
              <div className="bg-yellow-400/10 p-4 rounded-lg border border-yellow-400/30">
                <p className="mb-4">{t('privacyContactDesc')}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-yellow-400" />
                    <span>cutlermovar@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-yellow-400" />
                    <span>+36 70 335 5733</span>
                  </div>
                  <div className="flex items-start space-x-3 md:col-span-2">
                    <MapPin className="h-4 w-4 text-yellow-400 mt-1" />
                    <span>9200 Mosonmagyaróvár, Kálnoki utca 11.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 10. Hatálybalépés */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">{t('effectiveDate')}</h3>
              <div className="bg-black/40 p-4 rounded-lg border border-yellow-400/20">
                <p><strong>{t('lastUpdated')}:</strong> 2025. január 28.</p>
                <p className="mt-2 text-gray-300">{t('policyUpdateDesc')}</p>
                <div className="mt-4 pt-4 border-t border-yellow-400/20">
                  <h4 className="font-semibold text-white mb-2">Verziókövetés:</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• v2.0 (2025.01.28) - GDPR teljes megfelelőség, süti rendszer frissítés</li>
                    <li>• v1.0 (2024.01.01) - Alapvető adatvédelmi szabályzat</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 11. Panaszkezelés */}
            <section>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">Panaszkezelés és Jogorvoslat</h3>
              <div className="space-y-4">
                <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                  <h4 className="font-semibold text-red-400 mb-2">Panasz benyújtása:</h4>
                  <p className="text-sm text-gray-300 mb-3">
                    Adatvédelmi panaszát elsősorban közvetlenül hozzánk intézze:
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-red-400" />
                      <span className="text-sm">cutlermovar@gmail.com</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-red-400" />
                      <span className="text-sm">+36 70 335 5733</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                  <h4 className="font-semibold text-blue-400 mb-2">Hatósági panasz:</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    Panaszt tehet a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH):
                  </p>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p><strong>Cím:</strong> 1055 Budapest, Falk Miksa utca 9-11.</p>
                    <p><strong>Postacím:</strong> 1363 Budapest, Pf. 9.</p>
                    <p><strong>Telefon:</strong> +36 1 391 1400</p>
                    <p><strong>E-mail:</strong> ugyfelszolgalat@naih.hu</p>
                    <p><strong>Weboldal:</strong> www.naih.hu</p>
                  </div>
                </div>
                
                <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2">Válaszadási kötelezettség:</h4>
                  <p className="text-sm text-gray-300">
                    Panaszára 30 napon belül érdemi választ adunk. Összetett esetekben 
                    ez 60 napra meghosszabbítható, amelyről előzetesen tájékoztatjuk.
                  </p>
                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-yellow-400/30 bg-black/40 flex-shrink-0">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2024 Botond Fitness Edzőterem - {t('allRightsReserved')}
            </p>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors shadow-lg"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;