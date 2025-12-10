import React, { useState } from 'react';
import { Phone, Mail, Instagram, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xovgklzv", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
      } else {
        alert("There was a problem submitting your form. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("There was a problem submitting your form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="bg-slate-950 text-white pt-24 pb-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md">
              Ready to find your dream property? Contact Alamgir Mansuri today for a consultation. We serve clients all over Mumbai.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-slate-900 rounded-lg text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors border border-slate-800">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <p className="text-slate-400">+91 98920 88908</p>
                  <p className="text-slate-400">+91 79770 51692</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-slate-900 rounded-lg text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors border border-slate-800">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <a href="mailto:rbmproperties786@gmail.com" className="text-slate-400 hover:text-white transition-colors">
                    rbmproperties786@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-slate-900 rounded-lg text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors border border-slate-800">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Follow Us</h4>
                  <a 
                    href="https://instagram.com/rbmproperties.mumbai" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    @rbmproperties.mumbai
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                 <div className="p-3 bg-slate-900 rounded-lg text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors border border-slate-800">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-slate-400">
                    110/877 Motilal Nagar no.1,<br/>
                    Goregaon West, Mumbai 400104
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-1/2 bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800 relative overflow-hidden">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in-down">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={48} className="text-green-500" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400 max-w-xs mx-auto mb-8">
                  Thank you for contacting RBM Properties. We will get back to you shortly.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">Your Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" 
                        placeholder="+91 98765 43210" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">I'm interested in</label>
                    <select 
                      name="interest"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      <option value="Buying (Residential/Commercial)">Buying (Residential/Commercial)</option>
                      <option value="Renting (Flat/PG/Guest House)">Renting (Flat/PG/Guest House)</option>
                      <option value="Commercial / Godowns">Commercial / Godowns</option>
                      <option value="Land / Bungalows">Land / Bungalows</option>
                      <option value="Selling my Property">Selling my Property</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Message</label>
                    <textarea 
                      name="message"
                      required
                      rows={4} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" 
                      placeholder="I'm interested in a commercial space in Goregaon..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] flex justify-center items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="border-t border-slate-900 mt-20 pt-8 text-center">
          <p className="text-slate-500">© {new Date().getFullYear()} RBM Properties. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
