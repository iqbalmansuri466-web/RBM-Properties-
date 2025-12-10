import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Building2, Home, Map } from 'lucide-react';

type SeparatorType = 'skyline' | 'home' | 'land';

interface ParallaxSeparatorProps {
  type: SeparatorType;
}

const config = {
  skyline: {
    // Updated to a modern commercial glass building image
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop",
    icon: Building2,
    text: "Iconic Commercial Hubs",
    sub: "Premium Offices in Andheri, BKC & Lower Parel"
  },
  home: {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1920&auto=format&fit=crop",
    icon: Home,
    text: "Luxury Living",
    sub: "Premium Flats, Villas & Penthouses"
  },
  land: {
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop",
    icon: Map,
    text: "Prime Land",
    sub: "Investment Opportunities & Plots"
  }
};

export const ParallaxSeparator: React.FC<ParallaxSeparatorProps> = ({ type }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.3 });
  const { image, icon: Icon, text, sub } = config[type];

  return (
    <section 
      className="relative h-[400px] w-full overflow-hidden flex items-center justify-center bg-slate-900"
    >
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ 
          backgroundImage: `url(${image})`,
        }}
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-slate-900/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/40" />

      {/* Animated Content */}
      <div 
        ref={ref}
        className={`relative z-10 text-center text-white transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="flex justify-center mb-6">
          <div className={`p-6 rounded-full border-2 border-white/20 bg-white/10 backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all duration-1000 ease-out ${isVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-180'}`}>
            <Icon size={64} className="text-amber-400 drop-shadow-lg" />
          </div>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight drop-shadow-xl">{text}</h2>
        <div className={`h-1 bg-amber-500 mx-auto mb-4 rounded-full transition-all duration-1000 delay-300 ${isVisible ? 'w-24' : 'w-0'}`} />
        <p className="text-lg md:text-2xl text-slate-200 font-light tracking-wide drop-shadow-md max-w-xl mx-auto px-4">
          {sub}
        </p>
      </div>
    </section>
  );
};
