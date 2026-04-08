import React from 'react';
import { testimonials } from '../data/content';

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">Client Feedback</h2>
          <h3 className="text-4xl md:text-6xl font-bold font-display leading-tight">
            What <span className="text-secondary">Partners</span> Say
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="glass p-10 rounded-3xl border border-white/5 relative">
              <div className="text-5xl text-primary/20 absolute top-6 right-8 font-serif">"</div>
              <p className="text-slate-300 text-lg italic mb-8 relative z-10 leading-relaxed">
                {t.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-white">{t.name}</h5>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
