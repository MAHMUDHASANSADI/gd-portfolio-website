import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Let's Connect</h2>
            <h3 className="text-4xl md:text-6xl font-bold font-display leading-tight mb-8">
              Have a Project <br /><span className="text-secondary">In Mind?</span>
            </h3>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              Whether you need a complete branding overhaul or just a simple logo, I'm here to help bring your vision to life.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl text-primary">📧</div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Email Me</div>
                  <div className="text-xl font-bold">hello@gdpro.com</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl text-secondary">📍</div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Location</div>
                  <div className="text-xl font-bold">Digital Nomad / Planet Earth</div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary transition-all text-xl">In</a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary transition-all text-xl">Be</a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary transition-all text-xl">Dr</a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary transition-all text-xl">Ig</a>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl border border-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Your Name</label>
                  <input type="text" className="w-full bg-slate-800/50 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Your Email</label>
                  <input type="email" className="w-full bg-slate-800/50 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-secondary transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Subject</label>
                <input type="text" className="w-full bg-slate-800/50 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Message</label>
                <textarea rows="5" className="w-full bg-slate-800/50 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-secondary transition-all" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-5 rounded-2xl text-lg hover:shadow-lg hover:shadow-primary/20 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <footer className="mt-24 pt-12 border-t border-white/5 text-center text-slate-600 text-sm">
        <p>&copy; 2026 GD.PRO DESIGN STUDIO. ALL RIGHTS RESERVED.</p>
      </footer>
    </section>
  );
};

export default Contact;
