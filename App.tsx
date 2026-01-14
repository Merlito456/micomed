
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import GeminiChat from './components/GeminiChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProductSection />
        
        {/* Why Choose Us Minimal Banner */}
        <section className="bg-blue-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">2000+</p>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">Devices Installed</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">24/7</p>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">Technical Support</p>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1.5 rounded-lg">
              <div className="w-4 h-4 bg-blue-600 rounded-sm" />
            </div>
            <span className="font-poppins font-bold text-white tracking-tighter">MICO MED TRADING</span>
          </div>
          <p className="text-sm">© 2024 MICO MED TRADING CORPORATION. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <GeminiChat />
    </div>
  );
};

export default App;
