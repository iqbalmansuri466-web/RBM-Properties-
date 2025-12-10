import React from 'react';
import { Star, Quote } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const About: React.FC = () => {
  const services = ["Guest Houses", "PGs", "Commercial", "Residential", "Godowns", "Land", "Bungalows"];

  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
       {/* Background subtle elements */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-900/40 to-transparent pointer-events-none" />
       <div className="absolute -left-20 top-40 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Experience Card Side (Left) */}
          <div className="lg:w-1/2 w-full relative flex justify-center lg:justify-start">
            <FadeIn>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl w-full lg:max-w-[600px] h-[500px] border border-slate-800 bg-slate-900 flex flex-col justify-center items-center text-center p-8 group transition-all duration-500 hover:shadow-amber-500/20 hover:border-amber-500/30">
                {/* Background Gradient & Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black z-0" />
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] z-0" />
                
                {/* Content */}
                <div className="relative z-10 transform transition-transform duration-500 group-hover:scale-105">
                    <div className="flex items-baseline justify-center gap-2">
                        <span className="text-amber-500 font-black text-9xl tracking-tighter leading-none drop-shadow-2xl">
                            15
                        </span>
                        <span className="text-amber-400 font-bold text-6xl md:text-7xl">+</span>
                    </div>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto my-6 rounded-full shadow-lg"></div>
                    <h3 className="text-white text-3xl md:text-4xl font-extrabold uppercase tracking-widest drop-shadow-lg">
                        Years of Experience
                    </h3>
                    <p className="text-slate-400 mt-4 text-lg font-medium tracking-wide">Serving Mumbai Real Estate</p>
                </div>
              </div>
              
              {/* Decorative Elements around card */}
              <div className="absolute -z-10 -top-5 -left-5 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl" />
              <div className="absolute -z-10 -bottom-5 -right-5 w-40 h-40 bg-blue-900/20 rounded-full blur-3xl" />
            </FadeIn>
          </div>

          {/* Content Side (Right) */}
          <div className="lg:w-1/2 w-full">
            <FadeIn delay={200}>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-slate-900 rounded-full border border-slate-800 shadow-sm">
                 <Star size={16} className="text-amber-500 fill-amber-500" />
                 <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">About RBM Properties</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                Redefining Luxury <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Real Estate in Mumbai</span>
              </h2>
              
              <p className="text-slate-400 text-lg font-medium leading-relaxed mb-8">
                With a legacy built on trust, transparency, and excellence, RBM Properties is dedicated to connecting clients with their perfect spaces. We don't just close deals; we open doors to new beginnings across the entire city.
              </p>

              {/* Founder Spotlight Block */}
              <div className="relative mb-10 p-8 bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-l-4 border-amber-500 border-y border-r border-slate-800 shadow-xl group hover:border-r-amber-500/30 hover:border-y-amber-500/30 transition-all duration-300">
                <Quote className="absolute top-6 right-6 text-slate-800 group-hover:text-amber-500/20 transition-colors" size={48} />
                
                <p className="text-slate-300 italic text-lg mb-6 relative z-10 font-light pr-8">
                  "Our mission is simple: To provide honest, transparent, and premium real estate services that turn your property dreams into reality."
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/20">
                    AM
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-wide group-hover:text-amber-400 transition-colors uppercase">
                      ALAMGIR MANSURI
                    </h3>
                    <p className="text-amber-500 font-bold text-xs uppercase tracking-[0.2em] mt-1">Founder & Real Estate Broker</p>
                  </div>
                </div>
              </div>

              {/* Services Tags */}
               <div className="mb-10">
                <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider text-slate-500">
                  <span className="w-6 h-0.5 bg-amber-500 rounded-full"></span>
                  Our Expertise
                </h4>
                <div className="flex flex-wrap gap-3">
                  {services.map((service, i) => (
                    <span key={i} className="px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm font-bold text-slate-300 hover:text-white hover:border-amber-500/50 hover:bg-slate-800 hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] transition-all cursor-default select-none">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              
              <a href="#contact" className="inline-flex h-14 items-center justify-center rounded-lg bg-amber-500 px-10 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 hover:scale-105 hover:shadow-amber-500/40 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-950">
                 Connect With Founder
              </a>

            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
