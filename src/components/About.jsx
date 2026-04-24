import React from 'react';
import { personalInfo, skills } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop" 
                alt="Civil Engineer working" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-accent rounded-sm z-0"></div>
          </div>

          {/* Content Side */}
          <div>
            <div className="mb-2 flex items-center gap-4">
              <div className="h-1 w-12 bg-accent"></div>
              <span className="text-accent font-bold uppercase tracking-wider text-sm">About Me</span>
            </div>
            <h2 className="text-4xl font-heading font-bold text-deep-blue mb-6">
              Building the Future,<br/>One Blueprint at a Time.
            </h2>
            <p className="text-steel text-lg mb-8 leading-relaxed">
              {personalInfo.shortBio}
            </p>

            <h3 className="text-xl font-heading font-bold text-deep-blue mb-6">Core Competencies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-light rounded-sm border-l-4 border-transparent hover:border-accent transition-colors duration-300">
                  <div className="text-deep-blue">
                    {skill.icon}
                  </div>
                  <span className="font-medium text-gray-800">{skill.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 border border-deep-blue text-deep-blue font-medium rounded-sm hover:bg-deep-blue hover:text-white transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
