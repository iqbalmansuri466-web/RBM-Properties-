import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const RBMLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RBM Properties Logo">
    <defs>
      <linearGradient id="gold-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCD34D" />
        <stop offset="50%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.5"/>
      </filter>
    </defs>
    
    {/* Group for the Logo Icon Elements */}
    <g filter="url(#shadow)">
      {/* Skyscraper behind the M */}
      <path 
        d="M260 60 L260 160 L310 160 L310 80 L260 60Z" 
        fill="#f8fafc" 
        stroke="url(#gold-gradient)" 
        strokeWidth="4" 
      />
      <line x1="275" y1="70" x2="275" y2="160" stroke="url(#gold-gradient)" strokeWidth="3" />
      <line x1="295" y1="85" x2="295" y2="160" stroke="url(#gold-gradient)" strokeWidth="3" />

      {/* House Roof over R and B */}
      {/* Main Roof Triangle */}
      <path 
        d="M60 100 L160 30 L260 100" 
        fill="none"
        stroke="url(#gold-gradient)" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Chimney */}
      <path d="M80 85 V50 H100 V70" stroke="url(#gold-gradient)" strokeWidth="5" strokeLinecap="round" fill="#f8fafc" />
      
      {/* Window in Roof */}
      <rect x="145" y="65" width="30" height="30" stroke="url(#gold-gradient)" strokeWidth="3" fill="#f8fafc" />
      <line x1="160" y1="65" x2="160" y2="95" stroke="url(#gold-gradient)" strokeWidth="2" />
      <line x1="145" y1="80" x2="175" y2="80" stroke="url(#gold-gradient)" strokeWidth="2" />
    </g>

    {/* Main Text RBM */}
    <text 
      x="200" 
      y="165" 
      textAnchor="middle" 
      fontFamily="Inter, sans-serif" 
      fontWeight="900" 
      fontSize="110" 
      fill="#f8fafc" 
      stroke="url(#gold-gradient)" 
      strokeWidth="3"
      style={{ textShadow: '4px 4px 10px rgba(0,0,0,0.5)' }}
    >
      RBM
    </text>
    
    {/* Underline */}
    <line x1="50" y1="175" x2="350" y2="175" stroke="url(#gold-gradient)" strokeWidth="4" strokeLinecap="round" />

    {/* Subtitle PROPERTIES */}
    <text 
      x="200" 
      y="205" 
      textAnchor="middle" 
      fontFamily="Inter, sans-serif" 
      fontWeight="700" 
      fontSize="24" 
      fill="#f8fafc" 
      letterSpacing="4"
    >
      RBM PROPERTIES
    </text>
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-md shadow-lg py-1'
          : 'bg-gradient-to-b from-slate-950/80 to-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo - Increased Size */}
        <a href="#home" className="flex items-center group cursor-pointer relative z-50">
          <RBMLogo className="h-20 md:h-28 w-auto drop-shadow-2xl transition-transform duration-300 group-hover:scale-105" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-bold hover:text-amber-400 transition-colors uppercase tracking-wider ${
                isScrolled ? 'text-slate-200' : 'text-white'
              }`}
              style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="relative px-5 py-2 bg-amber-500 text-slate-900 text-sm font-bold rounded-full overflow-hidden group shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-amber-400">Get in Touch</span>
            <div className="absolute inset-0 bg-slate-900 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-amber-500 transition-colors relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-slate-950/95 backdrop-blur-xl animate-fade-in-down flex items-center justify-center">
          <div className="flex flex-col p-6 gap-6 text-center">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white text-2xl font-bold hover:text-amber-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 px-8 py-4 bg-amber-500 rounded-full text-slate-900 text-xl font-bold shadow-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
