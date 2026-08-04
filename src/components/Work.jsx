import React, { useState } from 'react';
import { Folder, Filter, HardDrive } from 'lucide-react';
import ProjectCard from './ProjectCard';
import '../styles/Work.css';

const projects = [
  { 
    title: "Dan's Automotive",
    description: 'A premium auto repair and service web platform featuring appointment booking, service catalogs, and modern automotive branding.',
    tags: ['React', 'Tailwind CSS', 'Automotive'],
    category: 'fullstack',
    gradient: 'linear-gradient(135deg, #df5645 0%, #ebb134 100%)',
    image: '/dans_automotive_pixel.png',
    designUrl: 'https://dan-s-automotive.vercel.app/',
    websiteUrl: 'https://dan-s-automotive.vercel.app/'
  },
  { 
    title: 'Apex Forge Gym',
    description: 'A fitness platform with workout tracking, trainer booking, and modern UI.',
    tags: ['React', 'Vite', 'Glassmorphism'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #48a058 0%, #3b77c5 100%)',
    image: '/apex_forge_gym_pixel.png',
    designUrl: 'https://gym-website-seven-zeta.vercel.app/',
    websiteUrl: 'https://gym-website-seven-zeta.vercel.app/'
  },
  { 
    title: 'Boutique Atelier',
    description: 'A luxurious fashion atelier & boutique web app with curated apparel displays and high-end aesthetics.',
    tags: ['React', 'Tailwind CSS', 'E-Commerce'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #e11d48 0%, #8b5cf6 100%)',
    image: '/boutique_atelier_pixel.png',
    designUrl: 'https://boutique-lilac-seven.vercel.app/',
    websiteUrl: 'https://boutique-lilac-seven.vercel.app/'
  },
  { 
    title: 'Sumitha Portfolio',
    description: 'A sleek, executive personal portfolio website featuring clean layout and responsive typography.',
    tags: ['React', 'Tailwind CSS', 'Portfolio'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #ebb134 0%, #df5645 100%)',
    image: '/sumitha_portfolio_pixel.png',
    designUrl: 'https://sumitha-portfolio-tawny.vercel.app/',
    websiteUrl: 'https://sumitha-portfolio-tawny.vercel.app/'
  },
  { 
    title: 'Nova Service',
    description: 'An interactive service application dashboard built with responsive grid systems.',
    tags: ['Vite', 'React', 'CSS Grid'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #ebb134 0%, #e11d48 100%)',
    image: '/nova_service_pixel.png',
    designUrl: 'https://nova-service.vercel.app/',
    websiteUrl: 'https://nova-service.vercel.app/'
  },
  { 
    title: 'Inlighntech',
    description: 'A software agency branding portal with focus on conversion optimization.',
    tags: ['Next.js', 'Tailwind CSS', 'Branding'],
    category: 'frontend',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b77c5 100%)',
    image: '/inlighntech_pixel.png',
    designUrl: 'https://www.inlighntech.com/',
    websiteUrl: 'https://www.inlighntech.com/'
  },
  { 
    title: 'ElderEase',
    description: 'An elder care management system with healthcare tracking, caregiver scheduling, and senior support tools.',
    tags: ['React', 'Node.js', 'Healthcare'],
    category: 'fullstack',
    gradient: 'linear-gradient(135deg, #3b77c5 0%, #8b5cf6 100%)',
    image: '/elderease_pixel.png',
    designUrl: 'https://elderease-kohl.vercel.app/',
    websiteUrl: 'https://elderease-kohl.vercel.app/'
  }
];

const categories = [
  { id: 'all', label: 'All Files (7)' },
  { id: 'frontend', label: 'Frontend Apps' },
  { id: 'fullstack', label: 'Fullstack Systems' }
];

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" className="work-section">
      <div className="retro-window work-window">
        {/* Window Header */}
        <div className="window-header">
          <div className="window-controls">
            <span className="window-dot close"></span>
            <span className="window-dot min"></span>
            <span className="window-dot max"></span>
          </div>
          <div className="window-title">
            <HardDrive size={14} />
            <span>File_Explorer — Selected_Projects.dmg</span>
          </div>
          <div className="window-badge">
            <span>ITEMS: {filteredProjects.length}</span>
          </div>
        </div>

        {/* Window Body */}
        <div className="window-body">
          <div className="section-header">
            <span className="section-subtitle">Portfolio Directory</span>
            <h2 className="section-title">Selected Work & Applications</h2>
            <p className="section-desc">
              Browse production web applications, client projects, and full-stack systems.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="retro-filter-bar">
            <div className="filter-label-tag">
              <Filter size={14} />
              <span>FILTER BY:</span>
            </div>
            <div className="filter-tabs">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`retro-tab-btn ${activeFilter === category.id ? 'active' : ''}`}
                >
                  <Folder size={14} />
                  <span>{category.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
