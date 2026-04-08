import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';

const Marketplace = ({ role }) => {
  const [filter, setFilter] = useState('All');

  const projects = [
    { id: 1, title: 'Global UI System Revamp', dept: 'Engineering', duration: '3 months', skills: ['React', 'CSS'], match: 92 },
    { id: 2, title: 'Customer Portal Backend', dept: 'Engineering', duration: '6 months', skills: ['Node.js', 'MongoDB'], match: 85 },
    { id: 3, title: 'AI Recommendation Engine', dept: 'Data Science', duration: '4 months', skills: ['Python', 'Machine Learning'], match: 45 },
    { id: 4, title: 'Marketing Site Redesign', dept: 'Design', duration: '2 months', skills: ['UI/UX', 'Figma'], match: 78 },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Internal Project Marketplace</h2>
        {role === 'Manager' && (
          <button className="btn btn-primary">+ Post New Project</button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        {['All', 'Engineering', 'Data Science', 'Design'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={filter === cat ? 'btn btn-primary' : 'btn btn-outline'}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2">
        {projects
          .filter(p => filter === 'All' || p.dept === filter)
          .map(project => (
            <ProjectCard key={project.id} project={project} role={role} />
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
