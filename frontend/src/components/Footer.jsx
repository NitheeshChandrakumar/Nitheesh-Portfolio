import React from 'react';
import { ArrowUp } from 'lucide-react';

const personalInfo = {
  name: "Nitheesh",
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 border-t border-white/10 relative z-10 bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
        
        <button 
          onClick={scrollToTop}
          className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white transition-colors group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
