import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import GymSections from './components/GymSections';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import CookieControlButton from './components/CookieControlButton';
import GoogleAnalytics from './components/GoogleAnalytics';
import ConvocoreChat from './components/ConvocoreChat';
import DiscountPopup from './components/DiscountPopup';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  useScrollReveal();
  
  console.log('App component loaded');
  
  return (
    <div className="min-h-screen bg-black">
      <GoogleAnalytics />
      <ConvocoreChat />
      {console.log('Rendering Header')}
      <Header />
      <main>
        {console.log('Rendering Hero')}
        <Hero />
        {console.log('Rendering About')}
        <About />
        {console.log('Rendering GymSections')}
        <GymSections />
        {console.log('Rendering Trainers')}
        <Trainers />
        {console.log('Rendering Pricing')}
        <Pricing />
        {console.log('Rendering Contact')}
        <Contact />
      </main>
      {console.log('Rendering Footer')}
      <Footer />
      <CookieBanner />
      <CookieControlButton />
      <DiscountPopup />
    </div>
  );
}

export default App;