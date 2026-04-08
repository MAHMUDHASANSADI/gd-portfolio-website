import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary opacity-20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary opacity-10 blur-[150px] rounded-full"></div>
      </div>

      <div className="section-padding max-w-7xl mx-auto text-center z-10">
        <h1 className="text-5xl md:text-8xl font-bold font-display tracking-tight mb-6">
          Crafting Visual <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Excellence</span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          I'm a visionary Graphics Designer dedicated to transforming complex ideas into stunning visual stories that resonate with your audience.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="#portfolio" className="bg-white text-dark px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
            View My Portfolio
          </a>
          <a href="#contact" className="border border-white border-opacity-20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-dark transition-all">
            Get In Touch
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-2xl animate-bounce text-slate-500">
        ↓
      </div>
    </section>
  );
};

export default Hero;
