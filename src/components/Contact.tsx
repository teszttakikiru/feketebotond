import React, { useState } from 'react';
import { MapPin, Phone, Mail, Facebook, Clock, Send } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useDeviceDetection } from '../hooks/useDeviceDetection';

const Contact = () => {
  const { t } = useTranslation();
  const device = useDeviceDetection();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Encode form data for Netlify
    const encode = (data: Record<string, string>) => {
      return Object.keys(data)
        .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
        .join("&");
    };

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "contact",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-gradient-to-b from-black via-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-yellow-400">{t('contactTitle')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('contactDesc')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 scroll-reveal-left">
            <div className="bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-xl border border-yellow-400/30 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6 flex items-center">
                <Phone className="h-6 w-6 mr-3" />
                {t('contactInfo')}
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-2">{t('address')}</h4>
                    <div className="text-gray-300 mb-4">
                      <p>9200 Mosonmagyaróvár</p>
                      <p>Kálnoki utca 11.</p>
                    </div>
                    {device.isMobile && (
                      <a
                        href="https://www.google.com/maps/place/Botond+Fitness/@47.879955,17.2777761,17z/data=!3m1!4b1!4m6!3m5!1s0x476b881d325245c9:0x7068f39c93467fcc!8m2!3d47.8799514!4d17.280351!16s%2Fg%2F1hhwb4gld"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2 w-full justify-center text-sm"
                      >
                        <MapPin className="h-4 w-4" />
                        <span>{t('openInMaps')}</span>
                      </a>
                    )}
                  </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">{t('phone')}</h4>
                    <p className="text-gray-300 mb-4">+36 70 335 5733</p>
                    {device.isMobile && (
                      <a 
                        href="tel:+36703355733" 
                        className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2 w-full justify-center text-sm"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{t('callNow')}</span>
                      </a>
                    )}
                  </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <p className="text-gray-300 mb-4">cutlermovar@gmail.com</p>
                    {device.isMobile && (
                      <a 
                        href="mailto:cutlermovar@gmail.com" 
                        className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2 w-full justify-center text-sm"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{t('sendEmail')}</span>
                      </a>
                    )}
                  </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-2">{t('openingHours')}</h4>
                    <div className="space-y-1 text-gray-300">
                      <p>{t('mondayFriday')}</p>
                      <p>{t('weekends')}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Facebook className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">{t('socialMedia')}</h4>
                    <a
                      href="https://facebook.com/botondmovar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      facebook.com/botondmovar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="scroll-reveal-right bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-xl border border-yellow-400/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-yellow-400 mb-6 flex items-center">
              <Send className="h-6 w-6 mr-3" />
              {t('writeToUs')}
            </h3>

            <form 
              name="contact"
              onSubmit={handleSubmit} 
              className="space-y-6"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
            >
              {/* Honeypot field for spam protection */}
              <input type="hidden" name="form-name" value="contact" />
              <div style={{ display: 'none' }}>
                <label>
                  Don't fill this out if you're human: <input name="bot-field" />
                </label>
              </div>

              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  {t('name')} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder={t('yourName')}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-400/30 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  {t('emailAddress')} *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-400/30 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-semibold mb-2">
                  {t('phoneNumber')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+36 30 123 4567"
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-400/30 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-2">
                  {t('message')} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  placeholder={t('howCanWeHelp')}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-400/30 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors resize-vertical"
                />
              </div>

              {/* Submit Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
                  <p className="text-green-400 font-semibold">{t('messageSent')}</p>
                  <p className="text-green-300 text-sm">{t('weWillReply')}</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4">
                  <p className="text-red-400 font-semibold">{t('errorSending')}</p>
                  <p className="text-red-300 text-sm">{t('tryAgain')}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 rounded-lg ${
                  device.isMobile ? 'px-6 py-4 text-lg' : 'px-6 py-3'
                }`}
              >
                <Send className="h-5 w-5" />
                <span>{isSubmitting ? t('sending') : t('sendMessage')}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 scroll-reveal">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              {t('findUs')} <span className="text-yellow-400">{t('us')}</span>
            </h3>
          </div>
          
          {/* Building Exterior Image */}
          <div className="mb-8">
            <div className="bg-gradient-to-br from-black/80 to-gray-900/80 p-6 rounded-xl border border-yellow-400/30 backdrop-blur-sm">
              <a 
                href="https://www.google.com/maps/place/Botond+Fitness/@47.879955,17.2777761,17z/data=!3m1!4b1!4m6!3m5!1s0x476b881d325245c9:0x7068f39c93467fcc!8m2!3d47.8799514!4d17.280351!16s%2Fg%2F1hhwb4gld?entry=ttu&g_ep=EgoyMDI1MDcyNy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-video rounded-lg overflow-hidden relative group cursor-pointer"
               title={t('clickForMaps')}
              >
                <img
                  src="/botond kivulrol.webp"
                  alt={t('buildingExterior')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-yellow-400/90 text-black px-4 py-2 rounded-lg font-semibold">
                    {t('openInMaps')}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;