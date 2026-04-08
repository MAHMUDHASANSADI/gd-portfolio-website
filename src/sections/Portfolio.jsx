import React from 'react';
import { projects } from '../data/content';

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">My Works</h2>
            <h3 className="text-4xl md:text-6xl font-bold font-display leading-tight">
              Selected <span className="text-primary text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Portfolios</span>
            </h3>
          </div>
          <div className="flex space-x-6 text-sm font-semibold uppercase tracking-widest text-slate-500">
            <button className="text-white border-b-2 border-primary pb-1">All</button>
            <button className="hover:text-primary transition-colors">Branding</button>
            <button className="hover:text-primary transition-colors">UI/UX</button>
            <button className="hover:text-primary transition-colors">Digital Art</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-primary text-sm font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h4 className="text-2xl font-bold text-white mb-4">{project.title}</h4>
                <button className="w-fit border border-white/20 px-6 py-2 rounded-full text-sm font-semibold hover:bg-white hover:text-dark transition-all">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="border-2 border-white/10 px-12 py-4 rounded-full font-bold hover:bg-white hover:text-dark transition-all">
            Browse More Works
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
