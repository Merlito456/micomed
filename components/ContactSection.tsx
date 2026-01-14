
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">
              Let's Advance Healthcare <span className="text-blue-400">Together</span>
            </h2>
            <p className="text-slate-400 mb-10 text-lg">
              Have questions about our products or need a custom quotation for your facility? Our specialists are ready to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-4 rounded-xl">
                  <Phone className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">Call Us</p>
                  <p className="text-lg">+1 (800) MICOMED</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-4 rounded-xl">
                  <Mail className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">Email Support</p>
                  <p className="text-lg">sales@micomed.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-4 rounded-xl">
                  <MapPin className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">Visit Us</p>
                  <p className="text-lg">123 Health Plaza, Tech City, MED 45678</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@hospital.com" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <select className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option>Product Inquiry</option>
                  <option>Technical Support</option>
                  <option>Bulk Order Request</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your requirements..." 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-900/40 transition-all">
                Send Inquiry <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
