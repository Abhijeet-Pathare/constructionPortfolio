import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { HardHat } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-[#061824] text-gray-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-2 mb-4">
              <HardHat className="w-8 h-8 text-accent" />
              <span className="font-heading font-bold text-xl tracking-wider text-white">
                VINAYAKSTR PVT LTD
              </span>
            </div>
            <p className="text-sm text-center md:text-left max-w-xs">
              Civil Engineering & Site Development Specialist shaping the future of infrastructure.
            </p>
          </div>

          <div className="flex justify-center space-x-6">
            <Link to="home" smooth={true} duration={500} className="cursor-pointer hover:text-accent transition-colors text-sm uppercase tracking-wider">Home</Link>
            <Link to="projects" smooth={true} duration={500} className="cursor-pointer hover:text-accent transition-colors text-sm uppercase tracking-wider">Projects</Link>
            <Link to="services" smooth={true} duration={500} className="cursor-pointer hover:text-accent transition-colors text-sm uppercase tracking-wider">Services</Link>
          </div>

          <div className="flex justify-center md:justify-end space-x-4">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
