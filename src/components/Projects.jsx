import React from 'react';
import { projects } from '../data/portfolioData';
import { ArrowRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="group rounded-sm overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-deep-blue/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 z-20 bg-accent text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm shadow-md">
          {project.category}
        </div>
      </div>
      
      <div className="p-8 border-t-4 border-accent">
        <h3 className="text-2xl font-heading font-bold text-deep-blue mb-3">{project.title}</h3>
        <p className="text-steel mb-6 line-clamp-3">
          {project.description}
        </p>
        
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span key={i} className="bg-light text-deep-blue text-xs font-medium px-2.5 py-1 rounded-sm border border-gray-200">
                {t}
              </span>
            ))}
          </div>
        </div>

        <button className="flex items-center text-accent font-bold uppercase tracking-wider text-sm hover:text-orange-600 transition-colors">
          View Details <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-2 flex items-center justify-center gap-4">
            <div className="h-1 w-12 bg-accent"></div>
            <span className="text-accent font-bold uppercase tracking-wider text-sm">Portfolio</span>
            <div className="h-1 w-12 bg-accent"></div>
          </div>
          <h2 className="text-4xl font-heading font-bold text-deep-blue mb-6">
            Featured Projects
          </h2>
          <p className="text-steel text-lg">
            A selection of recent engineering projects, demonstrating my expertise in structural design, site planning, and large-scale development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-deep-blue hover:bg-gray-800 text-white px-8 py-3 rounded-sm font-medium transition-colors inline-flex items-center">
            View Complete Portfolio <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Projects;
