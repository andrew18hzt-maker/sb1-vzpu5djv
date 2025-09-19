import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import LeadMagnet from './components/LeadMagnet';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Hero />
      <Services />
      <HowItWorks />
      <LeadMagnet />
      <Testimonials />
      <WhyChooseUs />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;