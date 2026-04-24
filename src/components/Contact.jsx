import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form submission
    alert('Message sent successfully! (This is a placeholder)');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info Side */}
          <div>
            <div className="mb-2 flex items-center gap-4">
              <div className="h-1 w-12 bg-accent"></div>
              <span className="text-accent font-bold uppercase tracking-wider text-sm">Get In Touch</span>
            </div>
            <h2 className="text-4xl font-heading font-bold text-deep-blue mb-6">
              Let's Discuss Your Next Project
            </h2>
            <p className="text-steel text-lg mb-12">
              Whether you need site planning, structural analysis, or project consulting, I'm ready to bring engineering excellence to your team.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-light p-4 rounded-full text-accent mr-6">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-deep-blue text-lg mb-1">Email</h4>
                  <p className="text-steel">{personalInfo.email}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-light p-4 rounded-full text-accent mr-6">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-deep-blue text-lg mb-1">Phone</h4>
                  <p className="text-steel">{personalInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-light p-4 rounded-full text-accent mr-6">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-deep-blue text-lg mb-1">Location</h4>
                  <p className="text-steel">Available for remote consulting & on-site worldwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-light p-10 rounded-sm shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-deep-blue mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Project Details</label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors resize-none"
                  placeholder="Tell me about your structural or site planning needs..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-4 rounded-sm flex justify-center items-center transition-colors shadow-md"
              >
                Send Message <Send className="ml-2 w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
