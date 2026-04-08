import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass-dark py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          GD.PRO
        </div>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
          <a href="#home" className="hover:text-primary transition-colors">Home</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Clients</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <button className="bg-primary hover:bg-opacity-80 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all">
          Hire Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
