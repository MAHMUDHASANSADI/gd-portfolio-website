import React from 'react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-slate-900/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative aspect-square rounded-2xl overflow-hidden glass border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
              alt="Designer Portrait" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/5">
            <div className="text-4xl font-bold text-primary">10+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest">Years Exp.</div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-display leading-tight mb-8">
            Turning Imagination into <span className="text-secondary">Impactful</span> Design.
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Hello! I'm a professional Graphics Designer based in the digital world. With over a decade of experience in visual communication, I've helped hundreds of brands find their unique voice and visual presence.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            I believe that great design is not just about aesthetics—it's about problem-solving. Every pixel I place has a purpose, from the smallest logo detail to the largest billboard layout.
          </p>
          
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <div className="text-2xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-slate-500 uppercase">Projects Done</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">98%</div>
              <div className="text-sm text-slate-500 uppercase">Happy Clients</div>
            </div>
          </div>

          <button className="border-b-2 border-primary text-white font-bold pb-2 hover:text-primary transition-colors">
            Download My Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
