import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Properties } from './components/Properties';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Contact } from './components/Contact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ParallaxSeparator } from './components/ParallaxSeparator';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-slate-100 bg-slate-950 selection:bg-amber-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        
        <About />
        
        <ParallaxSeparator type="skyline" />
        
        <WhyChooseUs />
        
        <ParallaxSeparator type="home" />
        
        <Properties />

        <ParallaxSeparator type="land" />
      </main>
      <Contact />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
