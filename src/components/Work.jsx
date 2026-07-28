import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import '../styles/Work.css';

const projects = [
  { 
    title: 'Leptotech',
    description: 'A professional business website and technology solutions hub showcasing robust services.',
    tags: ['React', 'Node.js', 'UI/UX Design'],
    category: 'fullstack',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    designUrl: 'https://leptotech.in/',
    websiteUrl: 'https://leptotech.in/'
  },
  { 
    title: 'Boutique Atelier',
    description: 'A luxurious fashion atelier & boutique web app with curated apparel displays and high-end aesthetics.',
    tags: ['React', 'Tailwind CSS', 'E-Commerce'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    designUrl: 'https://boutique-lilac-seven.vercel.app/',
    websiteUrl: 'https://boutique-lilac-seven.vercel.app/'
  },
  { 
    title: 'Apex Forge Gym',
    description: 'A dark glassmorphic fitness platform with workout tracking, trainer booking, and modern UI.',
    tags: ['React', 'Vite', 'Glassmorphism'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
    designUrl: 'https://gym-website-seven-zeta.vercel.app/',
    websiteUrl: 'https://gym-website-seven-zeta.vercel.app/'
  },
  { 
    title: 'ElderEase',
    description: 'An elder care management system with healthcare tracking, caregiver scheduling, and senior support tools.',
    tags: ['React', 'Node.js', 'Healthcare'],
    category: 'fullstack',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
    designUrl: 'https://elderease-kohl.vercel.app/',
    websiteUrl: 'https://elderease-kohl.vercel.app/'
  },
  { 
    title: 'Sumitha Portfolio',
    description: 'A sleek, executive personal portfolio website for a Senior Sales Executive featuring gold accents and clean typography.',
    tags: ['React', 'Tailwind CSS', 'Portfolio'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    designUrl: 'https://sumitha-portfolio-tawny.vercel.app/',
    websiteUrl: 'https://sumitha-portfolio-tawny.vercel.app/'
  },
  { 
    title: 'Inlighntech',
    description: 'A clean software agency branding portal with focus on conversion optimization.',
    tags: ['Next.js', 'Tailwind CSS', 'Branding'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    designUrl: 'https://www.inlighntech.com/',
    websiteUrl: 'https://www.inlighntech.com/'
  },
  { 
    title: 'Nova Service',
    description: 'An interactive service application dashboard built with responsive grid systems.',
    tags: ['Vite', 'React', 'CSS Grid'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #e11d48 100%)',
    designUrl: 'https://nova-service.vercel.app/',
    websiteUrl: 'https://nova-service.vercel.app/'
  }
];

const categories = [
  { id: 'all', label: 'All Work' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Fullstack' }
];

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" className="work-section">
      <div className="work-container">
        <div className="section-header reveal-on-scroll">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">Selected Work</h2>
          <p className="section-desc">
            A curated gallery of projects showing clean architecture, functional interfaces, and solid engineering.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs reveal-on-scroll">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
