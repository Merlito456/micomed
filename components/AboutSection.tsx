
import React from 'react';
import { FEATURES } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 medical-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/abt1/400/400" alt="Med1" className="rounded-3xl shadow-lg mt-8" />
              <img src="https://picsum.photos/seed/abt2/400/400" alt="Med2" className="rounded-3xl shadow-lg" />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 mb-6">
              Defining the Future of <br />
              <span className="text-blue-600">Trading Healthcare</span>
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Established with a vision to bridge the gap between innovation and clinical application, MICO MED TRADING CORPORATION has become a cornerstone of medical procurement in the region.
            </p>
            
            <div className="space-y-8">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
