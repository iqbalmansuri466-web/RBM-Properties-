import React from 'react';
import { ShieldCheck, TrendingUp, Handshake, FileCheck } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const features = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Trusted Service",
    description: "Built on a foundation of trust and integrity, serving hundreds of satisfied families in Mumbai."
  },
  {
    icon: <TrendingUp size={40} />,
    title: "Best Market Rates",
    description: "We negotiate the best deals for you, ensuring you get maximum value for your investment."
  },
  {
    icon: <FileCheck size={40} />,
    title: "Verified Listings",
    description: "Every property is strictly verified by our team to ensure authenticity, clarity, and peace of mind."
  },
  {
    icon: <Handshake size={40} />,
    title: "Expert Guidance",
    description: "From viewing to paperwork, we guide you through every step of the real estate journey."
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900 relative border-y border-slate-800">
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Why Choose RBM Properties?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              We go beyond just buying and selling. We build relationships and create homes.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div className="bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 transform hover:-translate-y-2 border border-slate-700 h-full flex flex-col items-center text-center group">
                <div className="mb-6 p-4 bg-slate-900 rounded-full text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
