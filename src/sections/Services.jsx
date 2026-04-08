import React from 'react';
import { services } from '../data/content';

const Services = () => {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-[0.3em] mb-4">What I Do</h2>
          <h3 className="text-4xl md:text-6xl font-bold font-display leading-tight">
            Specialized <span className="text-primary">Services</span> for Your Brand
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div key={index} className="glass p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 group">
              <div className="text-4xl mb-6 bg-slate-800 w-16 h-16 flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
