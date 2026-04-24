import {
  Building2,
  Map,
  HardHat,
  Ruler,
  Calculator,
  ClipboardList
} from 'lucide-react';

export const personalInfo = {
  name: "Vinayakstr Pvt Ltd",
  title: "Civil Engineer & Site Development Specialist",
  shortBio: "With over 10 years of experience in large-scale construction projects, I specialize in site design, urban planning, and structural integrity for major companies. My goal is to turn complex blueprints into safe, sustainable, and efficient structures.",
  email: "john.doe@civilengineering.example.com",
  phone: "+1 (555) 123-4567",
  linkedin: "https://linkedin.com/in/johndoe",
};

export const skills = [
  { name: "AutoCAD & Revit", icon: <Ruler className="w-6 h-6" /> },
  { name: "Site Planning", icon: <Map className="w-6 h-6" /> },
  { name: "Structural Analysis", icon: <Calculator className="w-6 h-6" /> },
  { name: "Project Management", icon: <ClipboardList className="w-6 h-6" /> },
];

export const services = [
  {
    title: "Site Design & Planning",
    description: "Comprehensive site evaluation, layout planning, and feasibility studies to optimize land use and ensure regulatory compliance.",
    icon: <Map className="w-10 h-10 text-accent" />
  },
  {
    title: "Structural Engineering",
    description: "In-depth structural analysis and design for commercial and industrial facilities, ensuring maximum safety and durability.",
    icon: <Building2 className="w-10 h-10 text-accent" />
  },
  {
    title: "Construction Consulting",
    description: "Expert guidance throughout the construction phase, including contractor coordination, quality control, and progress monitoring.",
    icon: <HardHat className="w-10 h-10 text-accent" />
  }
];

export const projects = [
  {
    id: 1,
    title: "Skyline Corporate Tower",
    category: "Commercial Development",
    description: "Led the site development and foundation planning for a 45-story commercial skyscraper in the downtown district. Coordinated with geotechnical experts and city planners.",
    tech: ["AutoCAD", "Revit", "SAP2000"],
    image: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Riverside Industrial Park",
    category: "Industrial Infrastructure",
    description: "Designed the grading, drainage, and utility layouts for a 200-acre logistics and manufacturing hub. Ensured zero flood-risk using advanced hydrological modeling.",
    tech: ["Civil 3D", "HEC-RAS", "GIS"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Metro Transit Hub Expansion",
    category: "Urban Transportation",
    description: "Provided structural consulting and site integration plans for a major subway and bus terminal expansion, minimizing passenger disruption during construction.",
    tech: ["STAAD.Pro", "AutoCAD", "Primavera P6"],
    image: "https://images.unsplash.com/photo-1590496794008-383c8070b257?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Green Valley Residential Estate",
    category: "Residential Planning",
    description: "Master-planned a sustainable 500-home community featuring eco-friendly water management systems and green spaces.",
    tech: ["Civil 3D", "AutoCAD", "Project Management"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop"
  }
];

export const testimonials = [
  {
    quote: "John's expertise in site planning saved us millions in potential grading issues. His attention to detail is unmatched.",
    name: "Sarah Jenkins",
    role: "Project Director, Apex Build Corp"
  },
  {
    quote: "A phenomenal engineer who brings clarity to complex structural challenges. He is our go-to consultant for large-scale developments.",
    name: "Michael Chen",
    role: "Chief Architect, Skyline Design"
  }
];
