import React from 'react';
import { Property } from '../types';
import { MapPin, BedDouble, Bath, Square, ArrowRight, Warehouse, Building, Home } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const featuredProperties: any[] = [
  {
    id: 1,
    title: "Luxury Sea-View Apartment",
    price: "₹ 5.5 Cr",
    location: "Bandra West, Mumbai",
    type: "Sale",
    details: "3 Bed • 3 Bath • 1450 Sq. Ft.",
    icon: <Home size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Spacious Industrial Godown",
    price: "₹ 1.2 L / mo",
    location: "Goregaon East, Mumbai",
    type: "Rent",
    details: "Commercial • 2500 Sq. Ft.",
    icon: <Warehouse size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Modern Office Space",
    price: "₹ 3.2 Cr",
    location: "Andheri East, Mumbai",
    type: "Sale",
    details: "Office • 1100 Sq. Ft.",
    icon: <Building size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Premium Paying Guest (PG)",
    price: "₹ 15,000 / mo",
    location: "Malad West, Mumbai",
    type: "Rent",
    details: "Shared • Furnished • WiFi",
    icon: <Home size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Independent Bungalow",
    price: "₹ 12.5 Cr",
    location: "Juhu, Mumbai",
    type: "Sale",
    details: "5 Bed • Garden • 4000 Sq. Ft.",
    icon: <Home size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-2495db98dada?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Commercial Shop",
    price: "₹ 85 L",
    location: "Kandivali, Mumbai",
    type: "Sale",
    details: "Shop Front • 450 Sq. Ft.",
    icon: <Building size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1556020685-ae41abfc9365?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Premium 2 BHK Flat",
    price: "₹ 1.8 Cr",
    location: "Borivali West, Mumbai",
    type: "Sale",
    details: "2 Bed • 2 Bath • 950 Sq. Ft.",
    icon: <Home size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Fully Furnished Office",
    price: "₹ 65,000 / mo",
    location: "Mindspace, Malad",
    type: "Rent",
    details: "Office • 600 Sq. Ft.",
    icon: <Building size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "Large Warehouse Space",
    price: "₹ 2.5 L / mo",
    location: "Bhiwandi, Thane",
    type: "Rent",
    details: "Warehouse • 5000 Sq. Ft.",
    icon: <Warehouse size={18} />,
    imageUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=800&auto=format&fit=crop"
  }
];

export const Properties: React.FC = () => {
  return (
    <section id="properties" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">Featured Listings</h2>
            <p className="text-slate-400 text-lg">Residential, Commercial, Godowns & More.</p>
          </FadeIn>
          <FadeIn delay={100}>
            <a href="#contact" className="hidden md:flex items-center gap-2 text-amber-500 font-bold hover:text-amber-400 transition-colors">
              View All Listings <ArrowRight size={20} />
            </a>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <FadeIn key={property.id} delay={index * 100}>
              <div className="group bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 border border-slate-800 flex flex-col h-full">
                {/* Image Container */}
                <div className="relative overflow-hidden h-64">
                  <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wide border border-slate-700">
                    {property.type}
                  </div>
                  <div className="absolute top-4 right-4 z-10 bg-amber-500 text-slate-950 px-3 py-1 rounded font-bold shadow-lg">
                    {property.price}
                  </div>
                  <img 
                    src={property.imageUrl} 
                    alt={property.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
                    {property.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-slate-400 mb-6">
                    <MapPin size={16} className="text-amber-500" />
                    <span className="text-sm">{property.location}</span>
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-center gap-2 py-4 border-t border-slate-800 text-slate-400 text-sm font-medium">
                       {property.icon}
                       <span>{property.details}</span>
                    </div>
                    
                    <button className="w-full mt-4 py-3 bg-slate-800 text-white font-semibold rounded-lg group-hover:bg-slate-700 transition-colors duration-300 border border-slate-700 group-hover:border-slate-600">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#contact" className="inline-flex items-center gap-2 bg-amber-500 text-slate-900 px-6 py-3 rounded-lg font-bold">
            View All Listings <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};
