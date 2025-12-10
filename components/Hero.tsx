import React, { useState, useEffect } from 'react';
import { Key, Home as HomeIcon } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const servicesList = [
  "Residential Homes",
  "Commercial Offices",
  "Guest Houses",
  "Paying Guests (PG)",
  "Industrial Godowns",
  "Prime Land",
  "Luxury Bungalows"
];

export const Hero: React.FC = () => {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % servicesList.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Parallax feel (fixed attachment) and Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1920&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <FadeIn>
          <div className="inline-block px-4 py-1.5 mb-6 border border-amber-500/30 bg-amber-500/10 rounded-full backdrop-blur-sm">
            <span className="text-amber-400 font-semibold tracking-wider text-sm uppercase">Serving All Over Mumbai</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight min-h-[160px] md:min-h-auto">
            Find Your Perfect <br className="hidden md:block" />
            <span className="text-amber-500 transition-all duration-500 ease-in-out inline-block">
              {servicesList[currentServiceIndex]}
            </span>
          </h1>
          
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            From Flats to Godowns, we provide trusted real estate solutions across the entire city of Mumbai.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#properties" 
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-lg transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <HomeIcon size={20} />
              Buy a Home
            </a>
            <a 
              href="#properties" 
              className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-bold rounded-lg transition-all transform hover:-translate-y-1 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Key size={20} />
              Rent a Home
            </a>
          </div>
        </FadeIn>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-amber-500 rounded-full" />
        </div>
      </div>
    </section>
  );
};
