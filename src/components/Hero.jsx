import React from 'react';
import { Link } from 'react-scroll';
import { ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-deep-blue/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h2 className="text-accent font-medium tracking-widest uppercase mb-4 animate-fade-in opacity-0" style={{ animationDelay: '0.2s' }}>
          Welcome to my portfolio
        </h2>
        <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
          {personalInfo.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto animate-slide-up opacity-0" style={{ animationDelay: '0.6s' }}>
          Engineering safe, sustainable, and innovative structures for tomorrow's cities.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0" style={{ animationDelay: '0.8s' }}>
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="cursor-pointer bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-sm font-medium transition-colors w-full sm:w-auto"
          >
            View Projects
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="cursor-pointer border-2 border-white text-white hover:bg-white hover:text-deep-blue px-8 py-3 rounded-sm font-medium transition-colors w-full sm:w-auto"
          >
            Contact Me
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <Link to="about" smooth={true} duration={500} className="cursor-pointer text-white/70 hover:text-white">
          <ChevronDown className="w-8 h-8" />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
