import React from 'react';

const ProjectCard = ({ project, role }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{project.title}</h3>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{project.dept} • {project.duration}</span>
        </div>
        {role === 'Employee' && (
          <div className={`badge ${project.match >= 80 ? 'match' : (project.match < 50 ? 'missing' : '')}`}>
            {project.match}% Match
          </div>
        )}
      </div>
      
      <div>
        <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: '500' }}>Required Skills:</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {project.skills.map(skill => (
            <span key={skill} className="badge">{skill}</span>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {role === 'Employee' ? (
          <>
            <button className="btn btn-primary" style={{ flex: 1, marginRight: '1rem' }}>Apply Now</button>
            <button className="btn btn-outline">Details</button>
          </>
        ) : (
          <>
            <button className="btn btn-primary" style={{ flex: 1, marginRight: '1rem' }}>View Applicants (3)</button>
            <button className="btn btn-outline">Edit</button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
