import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectCard from '../components/ProjectCard';

const API_BASE = "http://localhost:5000/api";

const Marketplace = ({ role }) => {
  const [filter, setFilter] = useState('All');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const userId = role === 'Manager' ? 'u3' : 'u1';
        const res = await axios.get(`${API_BASE}/jobs?userId=${userId}`);
        
        // Map backend job data to ProjectCard format
        const mappedJobs = res.data.map(job => ({
          id: job.id,
          title: job.title,
          dept: job.department,
          duration: job.openPositions + " positions",
          skills: job.requiredSkills || [],
          match: job.matchPercent,
          salary: job.salaryRange
        }));
        
        setJobs(mappedJobs);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load project marketplace.");
        setLoading(false);
      }
    };

    fetchJobs();
  }, [role]);

  const departments = ['All', ...new Set(jobs.map(j => j.dept))];

  if (loading) return <div className="animate-fade-in"><p>Scanning internal marketplace...</p></div>;
  if (error) return <div className="animate-fade-in"><p style={{ color: '#ef4444' }}>{error}</p></div>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Internal Project Marketplace</h2>
        {role === 'Manager' && (
          <button className="btn btn-primary">+ Post New Project</button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {departments.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={filter === cat ? 'btn btn-primary' : 'btn btn-outline'}
            style={{ whiteSpace: 'nowrap' }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2">
        {jobs
          .filter(p => filter === 'All' || p.dept === filter)
          .map(project => (
            <ProjectCard key={project.id} project={project} role={role} />
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
