import React from 'react';
import { services } from '../data/portfolioData';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-deep-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-4">
              <div className="h-1 w-12 bg-accent"></div>
              <span className="text-accent font-bold uppercase tracking-wider text-sm">Expertise</span>
            </div>
            <h2 className="text-4xl font-heading font-bold mb-6">
              Engineering Services
            </h2>
            <p className="text-gray-300 text-lg">
              Delivering specialized civil engineering solutions tailored to your project's unique requirements, from initial planning to final execution.
            </p>
          </div>
          <div className="mt-6 md:mt-0 hidden md:block text-right">
            <div className="inline-block p-4 border border-white/20 rounded-sm glass-effect backdrop-blur-none">
               <span className="text-4xl font-bold text-accent block">10+</span>
               <span className="text-sm uppercase tracking-wider text-gray-300">Years Experience</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white/5 border border-white/10 p-10 rounded-sm hover:bg-white/10 transition-colors duration-300 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                {service.icon}
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">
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
